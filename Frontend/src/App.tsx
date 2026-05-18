import './App.css'
import { Sidebar } from './Sidebar';
import { BodyComponent } from './bodyComponent';
import { DataContentProvider, PageContentProvider, SidebarContentProvider, TabContentProvider, usePageContent } from './contextapi';
import { PreAppComponents } from './Credential';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import SharedBrain from './SharedBrain';


function MainApp(){

    const { page } = usePageContent();

    return(
        <div>
          <PreAppComponents/>
          <div className={`flex bg-gray-100 ${page === "App" ? "" : "hidden"}`}>
            <Sidebar/>
            <BodyComponent/>
          </div>
        </div>
    )
  }

function App() {

  return (
    <BrowserRouter>
      <TabContentProvider>
        <DataContentProvider>
          <PageContentProvider>
            <SidebarContentProvider>
              <Routes>
                <Route
                  path='/'
                  element={<MainApp/>}
                />
                <Route
                  path='/share/:shareId/:tab'
                  element={<SharedBrain/>}
                />  
              </Routes>
            </SidebarContentProvider>  
          </PageContentProvider>
        </DataContentProvider>
      </TabContentProvider>  
    </BrowserRouter>  
  )
}

export default App
