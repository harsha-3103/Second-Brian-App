declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

import express from "express";
const app = express();
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET as string;
import { z } from "zod";
import cors from "cors";
import { ContentModel, UserModel } from "./db";
import { Request, Response, NextFunction } from "express";
import crypto from "crypto";


app.use(cors());

app.use(express.json());

app.post("/signup", async (req,res) => {
    
    try{
        const requiredBody = z.object({
            username: z.string().min(5, "Username should atleast be 5 char long").max(20, "Username can be a maximum of 20 char long"),
            password: z.string().min(5, "Password should atleast be 5 car long").max(20, "Password can be a maximum of 20 char long"),
            email: z.string().min(5).max(50).email()
        })

        const ParsedData = requiredBody.safeParse(req.body);

        if (!ParsedData.success){
            return res.status(400).json({
                message: "invalid input",
                error: ParsedData.error.issues
            })
        }

        const {username, password, email} = ParsedData.data;

        const hashedPassword = await bcrypt.hash(password, 10);

        await UserModel.create({
            username: username,
            password: hashedPassword,
            email: email
        })

        return res.json({
            message: "User Created"
        })
    } catch(err: any){

         if (err.code === 11000) {
            const duplicateField = Object.keys(err.keyValue)[0]; // "username" or "email"
            return res.status(409).json({
                message: `${duplicateField} already exists`
        });
    }

        return res.status(500).json({
            message: "User Creation Failed"
        })
    }
}) 

app.post("/signin", async (req,res) => {
    try{

        const requiredBody = z.object({
            username: z.string().min(3).max(20),
            password: z.string().min(5).max(20)
        })

        const ParsedData = requiredBody.safeParse(req.body);

        if(!ParsedData.success){
            return res.status(400).json({
                message: "invalid input",
                error: ParsedData.error.issues
            })
        }

        const { username, password } = ParsedData.data;

        const user = await UserModel.findOne({
            username: username
        })

        if(!user){
            return res.status(403).json({
                message: "invalid username, user doesnt exist"
            })
        }

        const verifiedPassword = await bcrypt.compare(password, user.password);

        if(!verifiedPassword){
            return res.status(403).json({
                message: "Invalid password"
            })
        }

        const token = jwt.sign({
            userId : user.id
        }, JWT_SECRET)

        res.status(200).json({
            message: "User signed in",
            token: token
        })

    }catch(err: any){
        res.status(500).json({
            message: "Error occured while signing in"
        })
    }
})

function auth(req: Request, res: Response, next: NextFunction){
    try{
        const token = req.headers.authorization;

        if(!token){
            return res.status(401).json({
                message: "token missing"
            })
        }

        const decodedInfo = jwt.verify(token, JWT_SECRET) as { userId: string }; //to get access to decodedInfo.userId

        req.userId = decodedInfo.userId;

        next();
    } catch(err){
        return res.status(500).json({
            messgae: "User authorization failed, request denied"
        })
    }
}
;

app.post("/add", auth, async (req: Request, res: Response) => {
    try{

        const requiredBody = z.object({
            type: z.enum(["Tweets", "Videos", "Documents", "Links"]),
            heading: z.string().min(1, "Heading required").max(20),
            title: z.string().min(1, "Title Required").max(20),
            description: z.string().max(2000).optional(),
            link: z.string().url("Invalid Url"),
            tags: z.string().max(100).optional(),
            date: z.string()
        })

        const ParsedData = requiredBody.safeParse(req.body);

        if(!ParsedData.success){
            return res.status(400).json({
                message: "invalid input",
                error: ParsedData.error.issues
            })
        }

        const { type, heading, title, description, link, tags, date } = ParsedData.data;
        
        const userId = req.userId;

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized"
            })
        }

        await ContentModel.create({
            userId: userId,
            type: type,
            heading: heading,
            title: title,
            description: description ?? "",
            link: link,
            tags: tags ?? "",
            date: date
        })

        return res.status(200).json({
            message: "Content Created"
        })

    } catch(err){
        return res.status(500).json({
            message: "Content creation failed"
        })
    }
})

app.get("/fetch", auth, async (req: Request, res: Response) => {
    try{

        const userId = req.userId;

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized"
            })
        }

        const response = await ContentModel.find({
            userId : userId
        })

        if(response.length === 0){ //db error is caught in catch block
            return res.status(404).json({
                message: "No content found"
            })
        }

        return res.status(200).json(response);

    }catch(err){
        return res.status(500).json({
            message: "DB error"
        })
    }
})

app.delete("/del", auth, async (req: Request, res: Response) => {
    
    const requiredBody = z.object({
        type: z.enum(["Tweets", "Videos", "Documents", "Links"]),
        heading: z.string().min(1, "Heading required").max(20),
        title: z.string().min(1, "Title Required").max(20),
        description: z.string().max(2000).optional(),
        link: z.string().url("Invalid Url"),
        tags: z.string().max(100).optional(),
        date: z.string()
    })

    const ParsedData = requiredBody.safeParse(req.body);

    try{
        if(!ParsedData.success){
            return res.status(403).json({
                message: "invalid input for deleting",
                error: ParsedData.error.issues
            })
        }

        const userId = req.userId;

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized"
            })
        }
        
        const { type, heading, title, description, link, tags, date } = ParsedData.data;

        const response = await ContentModel.deleteOne({
            userId : userId,
            type: type,
            heading: heading,
            title: title,
            description: description ?? "",
            link: link,
            tags: tags ?? "",
            date: date
        })

        if(!response){
            return res.status(404).json({
                message: "no matches found"
            })
        }

        return res.status(200).json({
            message: "Content deleted succesfully"
        })
    }catch(err){
        return res.json("server issue");
    }
})

app.put("/edit/:id", auth, async (req: Request, res: Response) => {
    try{

        const requiredBody = z.object({
            type: z.enum(["Tweets", "Videos", "Documents", "Links"]),
            heading: z.string().min(1, "Heading required").max(20),
            title: z.string().min(1, "Title Required").max(20),
            description: z.string().max(2000).optional(),
            link: z.string().url("Invalid Url"),
            tags: z.string().max(100).optional(),
            date: z.string()
        })

        const ParsedData = requiredBody.safeParse(req.body);

        if(!ParsedData.success){
            return res.status(400).json({
                message: "invalid input",
                error: ParsedData.error.issues
            })
        }

        const userId = req.userId;

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized"
            })
        }

        const {id} = req.params;

        await ContentModel.findOneAndUpdate(
            { _id: id, userId: userId },
            { ...ParsedData.data,
              description: ParsedData.data.description ?? "",
              tags: ParsedData.data.tags ?? ""
            }
        )

        return res.status(200).json({
            message: "Content Updated"
        })

    } catch(err){
        return res.status(500).json({
            message: "Error updating content"
        });
    }
})

app.post("/share", auth, async (req: Request, res: Response) => {

    try{
        const userId = req.userId;

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized"
            })
        }

        const user = await UserModel.findById(userId);

        if(!user){
            return res.status(404).json({
                message: "User not found"
            });
        }

        if(!user.shareId){
            user.shareId = crypto.randomUUID();
        }
        
        user.isPublic = true
        
        await user.save();

        return res.status(200).json({
            shareId: user.shareId
        })

    } catch(err){
        return res.json({
            message: "internal server issue"
        })
    }
})



app.get("/share/:shareId/:tab", async (req, res) => {

    try{
        const { shareId, tab } = req.params;

        const user = await UserModel.findOne({
            shareId,
            isPublic: true
        });

        if(!user){
            return res.status(404).json({
                message: "Shared brain not found"
            })
        }

        let content = await ContentModel.find({
            userId: user._id
        })

        if(tab === "Tags"){
            const tags = [... new Set(content.flatMap(c => c.tags ? c.tags.split(",") : []))];

            return res.status(200).json({
                username: user.username,
                content: tags
            });
        }
        else{
            if(tab !== "Home"){
                content = content.filter(x => x.type === tab);
            }

            return res.status(200).json({
                username: user.username,
                content: content
            });
        }

    }catch(err){
        return res.status(500).json({
            message: "Interval server error"
        })
    }
})

app.listen(3000);

