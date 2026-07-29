import {React,useState,useEffect} from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Update(){
    const {id}=useParams() 
    const navigate = useNavigate();
    const [book,setbook]=useState({
        Mailname:"",
        Firstname:"",
        Lastname:"",
        Email:"",
        Phone:"",
        StreetAddress:"",
        PostalCode:"",
        City:"",
        Country:"",
        Labels:""
    })
    const countries = ["India","United States","United Kingdom","Canada","Australia","Germany","France","Japan","China","Brazil","South Africa","Singapore","Russia","Italy","Netherlands"];
    const [errors,seterrors]=useState({});
    const [msg,setmsg]=useState([])
    const handleChange=(e)=>{
        setbook({...book,[e.target.name]:e.target.value});
    }
    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            const newErrors={}
            if(!book.Mailname){
                newErrors.Mailname="Mailname is required";
            }
            if(!book.Firstname){
                newErrors.Firstname="Firstname is required";
            }
            if(!book.Lastname){
                newErrors.Lastname="Lastname is required";
            }
            if(!book.Email){
                newErrors.Email="Email is required";
            }
            else if(!book.Email.includes("@") ||(!book.Email.includes(".com") && !book.Email.includes(".in"))){
                newErrors.Email="Invalid Email format";
            }
            if(!book.Phone){
                newErrors.Phone="Phone is required";
            }
            else if(book.Phone.length!==10){
                newErrors.Phone="Phone number must be 10 digits";
            }
            if(!book.StreetAddress){
                newErrors.StreetAddress="StreetAddress is required";
            }
            if(!book.PostalCode){
                newErrors.PostalCode="PostalCode is required";
            }
            else if(book.PostalCode.length!==6){
                newErrors.PostalCode="PostalCode must be 6 digits";
            }
            if(!book.City){
                newErrors.City="City is required";
            }
            if(!book.Country){
                newErrors.Country="Country is required";
            }
            if(!book.Labels){
                newErrors.Labels="Label is required";
            }
            console.log(newErrors);
            if(Object.keys(newErrors).length > 0){
                seterrors(newErrors);
                return;
            }
            seterrors({});
            const token=localStorage.getItem("token");
            const response=await axios.put(`http://localhost:3000/api/book/${id}`,book,
                {
                  headers: {
                    Authorization: `Bearer ${token}`
                  }
                }
            )
            console.log(response.data);
            setmsg(["Book updated succesfully"]);
            navigate("/get");
        }
        catch(err){
            console.log(err.response.data);
            setmsg(["error updating book"]);
        }    
    }
    useEffect(() => {
    const fetchBook = async () => {
        try {
            const token=localStorage.getItem("token");
            const response = await axios.get(`http://localhost:3000/api/book/${id}`,
                                          {
                                          headers:{
                                          Authorization:`Bearer ${token}`
                                          }
                                          }
                                      )
            setbook(response.data);
        }
        catch(err) {
            console.log(err);
        }
    };

    fetchBook();
}, [id]);

    return(
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
              <div className="modal-content">
                    <div className="modal-header bg-warning">
                        <h3 className="modal-title text-white">Change Address Details</h3>
                        <button type="button" className="btn-close" onClick={() => navigate("/add")}/>
                    </div>
                <div className="modal-body">
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
            <label className="form-label">
              How should your mail be addressed? <span style={{color:"red"}}>*</span>
            </label>
            <input
              type="text"
              className="form-control"
              name="Mailname"
              value={book.Mailname}
              onChange={handleChange}
            />
            {errors.Mailname && (
                          <div style={{color:"red"}}>
                              {errors.Mailname}
                          </div>
                          )}
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label>First Name</label> <span style={{color:"red"}}>*</span>
              <input
                type="text"
                className="form-control"
                name="Firstname"
                value={book.Firstname}
                onChange={handleChange}
              />
              {errors.Firstname && (
                            <div style={{color:"red"}}>
                                {errors.Firstname}
                            </div>
                            )}
            </div>

            <div className="col-md-6 mb-3">
              <label>Last Name <span style={{color:"red"}}>*</span></label>
              <input
                type="text"
                className="form-control"
                name="Lastname"
                value={book.Lastname}
                onChange={handleChange}
              />
              {errors.Lastname && (
                              <div style={{color:"red"}}>
                                  {errors.Lastname}
                              </div>
                          )}
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label>Email <span style={{color:"red"}}>*</span></label>
              <input
                type="email"
                className="form-control"
                name="Email"
                value={book.Email}
                onChange={handleChange}
              />
              {errors.Email && (
            <div style={{color:"red"}}>
                {errors.Email}
            </div>
        )}
            </div>

            <div className="col-md-6 mb-3">
              <label>Phone <span style={{color:"red"}}>*</span></label>
              <input
                type="text"
                className="form-control"
                name="Phone"
                value={book.Phone}
                onChange={handleChange}
              />
              {errors.Phone && (
        <div style={{color:"red"}}>
            {errors.Phone}
        </div>
    )}
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label>Street Address <span style={{color:"red"}}>*</span></label>
              <input
                type="text"
                className="form-control"
                name="StreetAddress"
                value={book.StreetAddress}
                onChange={handleChange}
              />
              {errors.StreetAddress && (
        <div style={{color:"red"}}>
            {errors.StreetAddress}
        </div>
    )}
            </div>

            <div className="col-md-6 mb-3">
              <label>Postal Code <span style={{color:"red"}}>*</span></label>
              <input
                type="text"
                className="form-control"
                name="PostalCode"
                value={book.PostalCode}
                onChange={handleChange}
              />
              {errors.PostalCode && (
        <div style={{color:"red"}}>
            {errors.PostalCode}
        </div>
    )}
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label>City <span style={{color:"red"}}>*</span></label>
              <input
                type="text"
                className="form-control"
                name="City"
                value={book.City}
                onChange={handleChange}
              />
              {errors.City && (
        <div style={{color:"red"}}>
            {errors.City}
        </div>
    )}
            </div>

            <div className="col-md-6 mb-3">
              <label>Country <span style={{color:"red"}}>*</span></label>
              <select
                className="form-select"
                name="Country"
                value={book.Country}
                onChange={handleChange}
              >
                <option value="">Select Country</option>

                {countries.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
              {errors.Country && (
        <div style={{color:"red"}}>
            {errors.Country}
        </div>
    )}
            </div>
          </div>

          <div className="mb-3">
            <label>Labels <span style={{color:"red"}}>*</span></label>
            <select
              className="form-select"
              name="Labels"
              value={book.Labels}
              onChange={handleChange}
            >
              <option value="">Choose Label</option>
              <option value="Family">Family</option>
              <option value="Friends">Friends</option>
              <option value="Colleagues">Colleagues</option>
            </select>
            {errors.Labels && (
        <div style={{color:"red"}}>
            {errors.Labels}
        </div>
    )}
          </div>

          <button
            type="submit"
            className="btn btn-warning me-2"
          >
            Update
          </button>

        </form>
        {Array.isArray(msg) &&
          msg.map((error, index) => (
            <div
              key={index}
              className="alert alert-danger mt-2"
            >
              {error}
            </div>
          ))}
      </div>
    </div>
  </div>
</div>

    );
};
export default Update;