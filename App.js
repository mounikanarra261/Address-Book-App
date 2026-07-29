import Add from "./components/Add";
import Update from "./components/Updatebyid";
import Get from "./components/Get";
import GetById from "./components/Getbyid";
import Delete from "./components/Delete";
import Login from "./components/Login";
import React from "react";
import {BrowserRouter,Routes,Route} from "react-router-dom";
import PrivateRoute from "./components/privateroute";
function App() {
  return (
      <BrowserRouter>
       
        <Routes>
          <Route path="/" element={<Add/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/update/:id" element={<PrivateRoute><Update/></PrivateRoute>}/>
          <Route path="/get" element={<PrivateRoute><Get/></PrivateRoute>}/>
          <Route path="/getbyid" element={<PrivateRoute><GetById/></PrivateRoute>}/>
          <Route path="/delete/:id" element={<PrivateRoute><Delete/></PrivateRoute>}/>
        </Routes>
      </BrowserRouter>
  );
}

export default App;
