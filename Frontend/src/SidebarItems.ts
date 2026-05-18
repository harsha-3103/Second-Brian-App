import type { Tab } from "./contextapi";

type Item = {
    image: string;
    title: Tab
}

export const SidebarItems: Item[] = [
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYN35I7IHTAoMwwfPirvefPo7DyDC4lIHt6A&s",
        title: "Home"
    },
    {
        image: "https://img.favpng.com/5/13/11/twitter-x-logo-black-x-symbol-simple-logo-gmkyBvMn_t.jpg",
        title: "Tweets"
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTabywRIH-rgief13oamF6FR6aDc-lkYjOgYQ&s",
        title: "Videos"
    },
    {
        image: "https://cdn-icons-png.freepik.com/512/4585/4585036.png",
        title: "Documents"
    },
    {
        image: "https://www.svgrepo.com/show/511040/link-horizontal.svg",
        title: "Links"
    },
    {
        image: "https://static.vecteezy.com/system/resources/previews/007/629/862/non_2x/hashtag-black-icon-isolated-on-white-background-free-vector.jpg",
        title: "Tags"
    }
]