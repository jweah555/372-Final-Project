import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import SignUp from './Pages/SignUp'
import Home from './Pages/Home'
import Login from './Pages/Login'

function App() {
  return (
    <>
     <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/SignUp" element={<SignUp />} />
          <Route path="/Login" element={<Login />} />
         
          {/* <Route path="/books/:id" element={<BookDetails />} />
          <Route path="/books/new" element={<BookForm />} />  */}
        </Routes>
      </Router>
    </>
  )
}

export default App
