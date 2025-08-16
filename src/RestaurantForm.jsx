import React, { useState } from "react";
import { toast } from 'react-toastify';


function RestaurantForm() {
    // const [name, setName] = useState('')
    const today = new Date();
    const maxDate = new Date();
    maxDate.setDate(today.getDate()+30);
const min = today.toISOString().split("T")[0];
const max = maxDate.toISOString().split("T")[0];
// console.log(min);
// console.log(max);

    const initialFormState = {
      name: '',
      email: '',
      phone: '',
      date: '',
      guests: '',
      comments: '',
      dining: '',
      foodRating: '',
      serviceRating: '',
      improvements: []

         };
         
    const [formData, setFormData] = useState(initialFormState)
  
  const handleChange = (e) => {
  const {name, value, type, checked} = e.target; 
  // We are using type and checked for checkboxes only checked = true when checked and checked = false when uncheck it
  if(type === 'checkbox')
  {
    setFormData((prev) => 
     {
      const newImprovements = checked ?  [...prev.improvements, value] : prev.improvements.filter((item) => item !== value)  ; 
      return {...prev, improvements : newImprovements}
     }
    )
    
  }
  else
    {
   setFormData((prev) => ({...prev, [name]: value}))
  console.log(e.target.value);
  }
   
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
     toast.success("Thank you! Your form has been submitted.");
    // alert("Thank you Your form has been submitted");
    setFormData(initialFormState);
  };
  return (
    <div id="main">
      <h1 id="title">Restaurant Reservation & Feedback</h1>

      <div id="form-outer">
        <p id="description">
          We'd love to hear your thoughts and help you book your next visit!
        </p>

        <form id="survey-form" onSubmit={handleSubmit} aria-labelledby="title" aria-describedby="description">
          <div className="row-tab">
            <div className="left-tab">
              <label  htmlFor="cname">
                * Full Name:
              </label>
            </div>
            <div className="right-tab">
              <input
                type="text"
                className="input-field"
                id="cname"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="row-tab">
            <div className="left-tab">
              <label id="email-label" htmlFor="email">
                * Email:
              </label>
            </div>
            <div className="right-tab">
              <input
                type="email"
                id="email"
                name="email"
                className="input-field"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="row-tab">
            <div className="left-tab">
              <label id="phone-label" htmlFor="phone">
                * Phone Number <span className="sr-only">(Format: 123-456-7890)</span>
              </label>
            </div>
            <div className="right-tab">
              <input
                type="tel"
                id="phone"
                name="phone"
                className="input-field"
                placeholder="e.g. 123-456-7890"
                value={formData.phone}
                onChange={handleChange}
                required
                pattern="\d{3}-\d{3}-\d{4}"
                title="Enter a phone number in the format 123-456-7890"
                aria-describedby="phone-help"
              />
                <small id="phone-help" style={{ marginLeft: "10px" }}>
      Format: 123-456-7890
    </small>
            </div>
          </div>

          <div className="row-tab">
            <div className="left-tab">
              <label id="date-label" htmlFor="date">
                * Date:
              </label>
            </div>
            <div className="right-tab">
              <input
                type="date"
                id="date"
                name="date"
                className="input-field"
               min={min}
               max={max}
                value={formData.date}
                onChange={handleChange}
                aria-describedby="date-help"
                required
              />
                  <small id="date-help" style={{ marginLeft: "10px" , "width": "80%", "display": "block"}}>
  Please select a date between {min} and {max}. Format: YYYY-MM-DD
</small>
            </div>
        
          </div>
          <div className="row-tab">
            <div className="left-tab">
              <label id="guests-label" htmlFor="guests">
                * Number of Guests:
              </label>
            </div>
            <div className="right-tab">
          
              <input
                type="number"
                id="guests"
                name="guests"
                value={formData.guests}
                className="input-field"
                placeholder="e.g. 2"
                onChange={handleChange}
                min="1"
                max="20"
                required
                aria-describedby="guests-help"
              />
                  <small id="guests-help" style={{"marginLeft": "10px" ,"width": "80%", "display": "block"}}>
  Enter a number between 1 and 20.
</small>
            </div>
          </div>



       <div className="row-tab">
            <fieldset className="fieldset-row" >
     
            <legend ><span aria-hidden="true">*</span> Dining Option: </legend>
        
            <div className="radio-group">
              <label className="radio-label" htmlFor="dinein">
                <input type="radio" name="dining" value="dine-in" id="dinein" onChange={handleChange} checked={formData.dining === "dine-in" } required/>Dine-In
              </label>
              <label className="radio-label" htmlFor="takeaway">
                <input type="radio" name="dining" value="take-away" id="takeaway" onChange={handleChange} checked={formData.dining === "take-away"}/>Takeaway
              </label>
            </div>
            </fieldset>
          </div>

          <div className="row-tab">
            <div className="left-tab">
              <label htmlFor="food-rating">How was the food?</label>
            </div>
            <div className="right-tab">
              <select id="food-rating" className="dropdown" name="foodRating" value={formData.foodRating} onChange={handleChange}>
                <option value="" >No rating</option>
                <option value="excellent">Excellent</option>
                <option value="good">Good</option>
                <option value="average">Average</option>
                <option value="poor">Poor</option>
              </select>
            </div>
          </div>
          <div className="row-tab">
            <div className="left-tab">
              <label htmlFor="service-rating">How was the service?</label>
            </div>
            <div className="right-tab">
              <select id="service-rating" className="dropdown" name="serviceRating" value={formData.serviceRating} onChange={handleChange}>
                <option value="" >
                  No rating
                </option>
                <option value="excellent">Excellent</option>
                <option value="good">Good</option>
                <option value="average">Average</option>
                <option value="poor">Poor</option>
              </select>
            </div>
          </div>
          <div className="row-tab">
            <fieldset>
              <legend> What can we improve? <br /> (Check all that apply) <br /></legend>
           
            <div className="checkbox-group">
              <label className="checkbox-label">
                <input type="checkbox" value="menu" onChange={handleChange} name="improvements" checked={formData.improvements.includes("menu")}/> Menu Variety
              </label>
              <label className="checkbox-label">
                <input type="checkbox" value="service" onChange={handleChange} name="improvements" checked={formData.improvements.includes("service")}/> Service Speed
              </label>
              <label className="checkbox-label">
                <input type="checkbox" value="cleanliness" onChange={handleChange} name="improvements" checked={formData.improvements.includes("cleanliness")}/>
                Cleanliness
              </label>
              <label className="checkbox-label">
                <input type="checkbox" value="ambience" onChange={handleChange} name="improvements" checked={formData.improvements.includes("ambience")}/>
                Ambiance
              </label>
              <label className="checkbox-label">
                <input type="checkbox" value="pricing" onChange={handleChange} name="improvements" checked={formData.improvements.includes("pricing")}/>
                Pricing
              </label>
            </div>

            </fieldset>
          </div>
          <div className="row-tab">
            <div className="left-tab">
              <label htmlFor="comments">Additional Comments:</label>
            </div>
            <div className="right-tab">
              <small id="comments-help" className="sr-only">Optional. Add special requests or extra feedback about your visit.</small> 
              <textarea
                id="comments"
                className="input-field"
                name="comments"
                onChange={handleChange}
                value={formData.comments}
                placeholder="Enter your comment here..."
                style={{ height: "50px", resize: "vertical" }}
                aria-describedby="comments-help"
              ></textarea>
             
            </div>
          </div>

          <button type="submit" id="submit">
            Submit Feedback
          </button>
          <button type="button" onClick={() => setFormData(initialFormState)}>Clear</button>
        </form>
      </div>
    </div>
  );
}

export default RestaurantForm;
