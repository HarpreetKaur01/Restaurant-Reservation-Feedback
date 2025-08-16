import React, { useState } from 'react';

function RestaurantForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    guests: '',
    datetime: '',
    dining: '',
    foodRating: '',
    serviceRating: '',
    favDish: '',
    improvements: [],
    comments: '',
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
 
    if (type === "checkbox") {
      setFormData((prev) => {
        const newImprovements = checked  ? [...prev.improvements, value] : prev.improvements.filter((item) => item !== value);
        return { ...prev, improvements: newImprovements };
      })
    } 
    else {
      // console.log("CHANGED FIELD:", { name, value, type, checked });
      setFormData((prev) => ({ ...prev, [name]: value }));
      
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted data:', formData);
    alert('Thank you for your feedback!');
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '600px', margin: '0 auto' }}>
      <label>Full Name*</label>
      <input type="text" name="name" value={formData.name} onChange={handleChange} required />

      <label>Email*</label>
      <input type="email" name="email" value={formData.email} onChange={handleChange} required />

      <label>Phone</label>
      <input type="tel" name="phone" value={formData.phone} onChange={handleChange} />

      <label>Number of Guests</label>
      <input type="number" name="guests" min="1" max="20" value={formData.guests} onChange={handleChange} />

      <label>Date & Time</label>
      <input type="datetime-local" name="datetime" value={formData.datetime} onChange={handleChange} />

      <label>Dining Option*</label>
      <label><input type="radio" name="dining" value="dine-in" onChange={handleChange} /> Dine-In</label>
      <label><input type="radio" name="dining" value="takeaway" onChange={handleChange} /> Takeaway</label>

      <label>How was the food?</label>
      <select name="foodRating" value={formData.foodRating} onChange={handleChange}>
        <option value="">Select a rating</option>
        <option value="excellent">Excellent</option>
        <option value="good">Good</option>
        <option value="average">Average</option>
        <option value="poor">Poor</option>
      </select>

      <label>How was the service?</label>
      <select name="serviceRating" value={formData.serviceRating} onChange={handleChange}>
        <option value="">Select a rating</option>
        <option value="excellent">Excellent</option>
        <option value="good">Good</option>
        <option value="average">Average</option>
        <option value="poor">Poor</option>
      </select>

      <label>Favorite Dish</label>
      <input type="text" name="favDish" value={formData.favDish} onChange={handleChange} />

      <label>What can we improve? (Check all that apply)</label>
      <label><input type="checkbox" value="menu" onChange={handleChange} name="improvements"/> Menu Variety</label>
      <label><input type="checkbox" value="service" onChange={handleChange} name="improvements"/> Service Speed</label>
      <label><input type="checkbox" value="cleanliness" onChange={handleChange} name="improvements"/> Cleanliness</label>
      <label><input type="checkbox" value="ambiance" onChange={handleChange} name="improvements"/> Ambiance</label>
      <label><input type="checkbox" value="pricing" onChange={handleChange} name="improvements"/> Pricing</label>

      <label>Additional Comments</label>
      <textarea name="comments" value={formData.comments} onChange={handleChange}></textarea>

      <button type="submit">Submit Feedback</button>
    </form>
  );
}

export default RestaurantForm;
