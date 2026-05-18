export type Content = {
    _id?: string,
    type: "Tweets" | "Videos" | "Documents" | "Links";
    heading: string;
    title: string;
    description: string;
    link: string;
    tags: string;
    date: string
}