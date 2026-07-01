import {React,useState} from "react";
import axios from "axios";

function GetById(){
    const[searchid,setsearchid]=useState("");
    const[book,setbook]=useState({});
    const [msg,setmsg]=useState("");
    const handleChange=(e)=>{
        setsearchid(e.target.value);
    }
    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            const response=await axios.get(`http://localhost:3000/api/book/${searchid}`);
            setbook(response.data);
            setmsg("Book by Id Details Displayed");
        }
        catch(err){
            setbook({});
            setmsg("Error Displaying book");
        }
    }
    return(
        <div className="container mt-4">
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Get By Id</label>
                    <input
                    type="text"
                    className="form-control"
                    name="Mailname"
                    value={searchid}
                    onChange={handleChange}/>
                    <button type="submit" className="btn btn-warning mt-2">Search</button>
                </div>
            </form>
            <h3>{msg}</h3>
    {book.id && (
        <div className="col-md-6 mb-4">
      <div className="card shadow">
        <div className="card-header bg-warning text-white">
          <h5 className="mb-0">
            {book.Firstname} {book.Lastname}
          </h5>
        </div>
        <div className="card-body">
            <p><strong>ID:</strong> {book.id}</p>
            <p><strong>Mail Name:</strong> {book.Mailname}</p>
            <p><strong>Email:</strong> {book.Email}</p>
            <p><strong>Phone:</strong> {book.Phone}</p>
            <p><strong>Street Address:</strong> {book.StreetAddress}</p>
            <p><strong>Postal Code:</strong> {book.PostalCode}</p>
            <p><strong>City:</strong> {book.City}</p>
            <p><strong>Country:</strong> {book.Country}</p>
            <p><strong>Label:</strong> {book.Labels}</p>
        </div>
      </div>
    </div>)}
    </div>)
;
}
export default GetById;