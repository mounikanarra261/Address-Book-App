import { React,useState,useEffect } from "react";
import { useParams,useNavigate } from "react-router-dom";
import axios from "axios";
function Delete(){
    const {id}=useParams();
    const navigate=useNavigate();
    const [msg,setmsg]=useState("");
    useEffect(()=>{
        const deletebook=async()=>{
            try{
                const response=await axios.delete(`http://localhost:3000/api/book/${id}`);
                console.log(response.data);
                setmsg("Book deleted succesfully");
                navigate("/add");
            }
            catch(err){
                console.log(err);
                setmsg("Error in deleting book");
            }
        };
        deletebook();
    },[id,navigate]);
    return(
        <div className="container mt-4">
            <h3>{msg}</h3>
        </div>
    );
};
export default Delete;