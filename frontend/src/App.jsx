import React from 'react'
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CatalogList from './pages/CatalogList';
import { Routes , Route} from 'react-router-dom';
import AddCatalog from './pages/AddCatalog';
import ProjectView from './pages/ProjectView';
import UpdateCatalog from './pages/UpdateCatalog';

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<CatalogList />}/>
        <Route path="/add" element={<AddCatalog />}/>
        <Route path="/catalog/:id" element={<ProjectView />} />
        <Route path="/update" element={<UpdateCatalog />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App;