import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { SignupForm } from "./components/signForm";
import Login from "./components/login";
import { ProductList } from "./components/productList";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // important pour le style des toasts

const App = () => {
  return (
    <>
      <ToastContainer
        position="top-right"        
        autoClose={3000}            
        hideProgressBar={false}     
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"             
      />

      <Router>
        <Routes>
          <Route path="/" element={<SignupForm />} />
          <Route path="/signForm" element={<SignupForm />} />
          <Route path="/login" element={<Login />} />
          <Route path="/products" element={<ProductList />} />
        </Routes>
      </Router>
    </>
  );
};

export default App;
