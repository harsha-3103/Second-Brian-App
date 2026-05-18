import { createContext, useContext, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import type { Content } from "./type";

type DataContextType = {
  data: Content[];
  setData: Dispatch<SetStateAction<Content[]>>;
};

const DataContext = createContext<DataContextType | null>(null);

export function DataContentProvider({
  children
}: {
  children: ReactNode;
}) {

  const [data, setData] = useState<Content[]>([]);

  return (
    <DataContext.Provider value={{ data, setData }}>
      {children}
    </DataContext.Provider>
  );
}

export function useDataContent() { //to avoid doing if(!ContentContext){....} everywhere

  const context = useContext(DataContext);

  if (!context) {
    throw new Error("useContent must be used inside ContentProvider");
  }

  return context;
}

//------------------------------------------

type Page = "Initial" | "Signup" | "Signin" | "App"

type PageContextType = {
  page: Page;
  setPage: Dispatch<SetStateAction<Page>>;
};

const PageContext = createContext<PageContextType | null>(null);

export function PageContentProvider({
  children
}: {
  children: ReactNode;
}) {

  const [page, setPage] = useState<Page>("Initial")

  return (
    <PageContext.Provider value={{ page, setPage }}>
      {children}
    </PageContext.Provider>
  );
}

export function usePageContent() { //to avoid doing if(!ContentContext){....} everywhere

  const context = useContext(PageContext);

  if (!context) {
    throw new Error("useContent must be used inside ContentProvider");
  }

  return context;
}


//--------------------------------------------

export type Tab = "Home" | "Tweets" | "Videos" | "Documents" | "Links" | "Tags"

type TabContextType = {
  Tab: Tab;
  setTab: Dispatch<SetStateAction<Tab>>;
};

const TabContext = createContext<TabContextType | null>(null);

export function TabContentProvider({
  children
}: {
  children: ReactNode;
}) {

  const [Tab, setTab] = useState<Tab>("Home")

  return (
    <TabContext.Provider value={{ Tab, setTab }}>
      {children}
    </TabContext.Provider>
  );
}

export function useTabContent() { //to avoid doing if(!ContentContext){....} everywhere

  const context = useContext(TabContext);

  if (!context) {
    throw new Error("useContent must be used inside ContentProvider");
  }

  return context;
}

//-----------------------------------------------

type SidebarContextType = {
  isSidebarOpen: boolean,
  setIsSidebarOpen: Dispatch<SetStateAction<boolean>>;
};

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

export function SidebarContentProvider({
  children
}: {
  children: ReactNode;
}) {

  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);

  return (
    <SidebarContext.Provider value={{ isSidebarOpen, setIsSidebarOpen }}>
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebarContent() { //to avoid doing if(!ContentContext){....} everywhere

  const context = useContext(SidebarContext);

  if (!context) {
    throw new Error("useContent must be used inside ContentProvider");
  }

  return context;
}




