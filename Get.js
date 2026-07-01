import {React,useState,useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Get(){
    const [books,setbook]=useState([])
    const [msg,setmsg]=useState("")
    const navigate=useNavigate()
    useEffect(()=>{
      const fetchBooks=async ()=>{
        try{
          const response=await axios.get("http://localhost:3000/api/book/all");
          setbook(response.data);
          setmsg("Books details displayed")
          }
          catch(err){
            console.log(err)
            setbook([])
            setmsg("Error in displaying book details")
          }
      };
      fetchBooks();
    },[]);
    return(
        <div style={{ marginTop: "30px", marginLeft: "0px" }}>
            <h3>{msg}</h3>
            <div className="row mt-4">
  {books.map((book, index) => (
    <div className="col-md-6 mb-4" key={index}>
      <div className="card shadow">
        <div className="card-header bg-warning text-white">
          <h5 className="mb-0">
            {book.Firstname} {book.Lastname}
          </h5>
        </div>
        <div className="card-body">
          <p>
            <strong>ID:</strong> {book.id}
          </p>
          <p>
            <strong>Mail Name:</strong> {book.Mailname}
          </p>

          <p>
            <strong>Email:</strong> {book.Email}
          </p>

          <p>
            <strong>Phone:</strong> {book.Phone}
          </p>

          <p>
            <strong>Street Address:</strong> {book.StreetAddress}
          </p>

          <p>
            <strong>Postal Code:</strong> {book.PostalCode}
          </p>

          <p>
            <strong>City:</strong> {book.City}
          </p>

          <p>
            <strong>Country:</strong> {book.Country}
          </p>

          <p>
            <strong>Label:</strong> {book.Labels}
          </p>
          <button className="btn btn-primary me-2" onClick={() => navigate(`/update/${book.id}`)}>
          Edit
          </button>
          <button
            className="btn btn-danger"
            onClick={() => navigate(`/delete/${book.id}`)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  ))}
</div>
        </div>
    );
};
export default Get;
