   <div className="row-tab">
            <fieldset className="fieldset-row">
     
               <legend >* Dining Option: </legend>
        
              
            {/* <div className="left-tab">
              
              <label htmlFor="dinein" id="check-box-label">
                * Dining Option:
              </label>
            </div> */}
            <div className="radio-group">
              <label className="radio-label" htmlFor="dinein">
                <input type="radio" name="dining" value="dine-in" id="dinein" onChange={handleChange} checked={formData.dining === "dine-in"}/>Dine-In
              </label>

              <label className="radio-label" htmlFor="takeaway">
                <input type="radio" name="dining" value="take-away" id="takeaway" onChange={handleChange} checked={formData.dining === "take-away"}/>Takeaway
              </label>
            </div>
           
            </fieldset>
          </div>