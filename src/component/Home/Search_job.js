import React from 'react'


function Search_job() {
  return (
   <>
   <div className="job-search-section section">
        <div className="container">
            <div className="job-search-wrap">

            
                <div className="job-search-form">
                    <form action="#">
                        <div className="row mb-n4">

                            <div className="col-lg-auto col-sm-6 col-12 flex-grow-1 mb-4 border rounded">
                                <input type="text" placeholder="e.g. web design"/>
                            </div>

                            <div className="col-lg-auto col-sm-6 col-12 flex-grow-1 mb-4 border rounded">
                                
                                <input type="text" placeholder="Location"/>
                            </div>

                            <div className="col-lg-auto col-sm-6 col-12 flex-grow-1 mb-4 ">
                                <select>
                                    <option value="1">Any category</option>
                                    <option value="2">Web Designer</option>
                                    <option value="3">Web Developer</option>
                                    <option value="4">Graphic Designer</option>
                                    <option value="5">App Developer</option>
                                    <option value="6">UI &amp; UX Expert</option>
                                </select>
                            </div>

                            <div className="col-lg-auto col-sm-6 col-12 flex-grow-1 mb-4">
                                <button className="btn" style={{backgroundColor:"#253c69", color:"white"}}>Search</button>
                            </div>

                        </div>
                    </form>
                </div>
              

            </div>
        </div>
    </div>
   
   
   </>
  )
}

export default Search_job
