import React from 'react'


function Job_start() {
  return (
   <>
    <div class="section section-padding">
        <div class="container">
            <div class="section-title">
                <h2 class="title">Latest Jobs</h2>
                <p>Here's the most recent job listed on the website.</p>
            </div>

            <div class="job-list-wrap">


                <a href="/job-single" class="job-list row">
                    <div class="company-logo col-auto">
                        <img src="assets/images/companies/company-1.png" alt="Company Logo"/>
                    </div>
                    <div class="salary-type col-auto order-sm-3">
                        <span class="salary-range">$5000 - $8000</span>
                        <span class="badge bg-success">Full Time</span>
                    </div>
                    <div class="content col">
                        <h6 class="title">Full Stack Backend Developer</h6>
                        <ul class="meta">
                            <li><strong class="text-primary">Envato</strong></li>
                            <li><i class="fa fa-map-marker"></i> 2023 Willshire Glen, GA-30009</li>
                        </ul>
                    </div>
                </a>
       
                <a href="/job-single" class="job-list row">
                    <div class="company-logo col-auto">
                        <img src="assets/images/companies/company-2.png" alt="Company Logo"/>
                    </div>
                    <div class="salary-type col-auto order-sm-3">
                        <span class="salary-range">$7000 - $13000</span>
                        <span class="badge bg-warning text-dark">Part Time</span>
                    </div>
                    <div class="content col">
                        <h6 class="title">Product UI & UX Expert</h6>
                        <ul class="meta">
                            <li><strong class="text-primary">Astha</strong></li>
                            <li><i class="fa fa-map-marker"></i> 2023 Willshire Glen, GA-30009</li>
                        </ul>
                    </div>
                </a>
             
                <a href="/job-single" class="job-list row">
                    <div class="company-logo col-auto">
                        <img src="assets/images/companies/company-3.png" alt="Company Logo"/>
                    </div>
                    <div class="salary-type col-auto order-sm-3">
                        <span class="salary-range">$5000 - $8000</span>
                        <span class="badge bg-danger">Freelance</span>
                    </div>
                    <div class="content col">
                        <h6 class="title">Full Stack Backend Developer</h6>
                        <ul class="meta">
                            <li><strong class="text-primary">Github</strong></li>
                            <li><i class="fa fa-map-marker"></i> 2023 Willshire Glen, GA-30009</li>
                        </ul>
                    </div>
                </a>
              
                <a href="/job-single" class="job-list row">
                    <div class="company-logo col-auto">
                        <img src="assets/images/companies/company-4.png" alt="Company Logo"/>
                    </div>
                    <div class="salary-type col-auto order-sm-3">
                        <span class="salary-range">$7000 - $13000</span>
                        <span class="badge bg-success">Full Time</span>
                    </div>
                    <div class="content col">
                        <h6 class="title">Product UI & UX Expert</h6>
                        <ul class="meta">
                            <li><strong class="text-primary">Medicore</strong></li>
                            <li><i class="fa fa-map-marker"></i> 2023 Willshire Glen, GA-30009</li>
                        </ul>
                    </div>
                </a>
             
                <a href="/job-single" class="job-list row">
                    <div class="company-logo col-auto">
                        <img src="assets/images/companies/company-5.png" alt="Company Logo"/>
                    </div>
                    <div class="salary-type col-auto order-sm-3">
                        <span class="salary-range">$5000 - $8000</span>
                        <span class="badge bg-success">Full Time</span>
                    </div>
                    <div class="content col">
                        <h6 class="title">Full Stack Backend Developer</h6>
                        <ul class="meta">
                            <li><strong class="text-primary">GreenSoul</strong></li>
                            <li><i class="fa fa-map-marker"></i> 2023 Willshire Glen, GA-30009</li>
                        </ul>
                    </div>
                </a>
         

            </div>
  

            <div class="text-center mt-4 mt-lg-5">
                <a href="job-list" class="btn " style={{backgroundColor:"#253c69", color:"white" }}>View All Jobs</a>
            </div>

        </div>
    </div>

    {/* <div className="section section-padding">
        <div className="container">
            <div className="section-title">
                <h2 className="title">Latest Jobs</h2>
                <p>Here's the most recent job listed on the website.</p>
            </div>

            
            <div className="job-list-wrap">

               
                <a href="/job-single" className="job-list row">
                    <div className="company-logo col-auto">
                        <img src="assets/images/companies/company-1.png" alt="Company Logo"/>
                    </div>
                    <div className="salary-type col-auto order-sm-3">
                        <span className="salary-range">$5000 - $8000</span>
                        <span className="badge bg-success">Full Time</span>
                    </div>
                    <div className="content col">
                        <h6 className="title">Full Stack Backend Developer</h6>
                        <ul className="meta">
                            <li><strong className="text-primary">Envato</strong></li>
                            <li><i className="fa fa-map-marker"></i> 2023 Willshire Glen, GA-30009</li>
                        </ul>
                    </div>
                </a>
               
                <a href="/job-single" className="job-list row">
                    <div className="company-logo col-auto">
                        <img src="assets/images/companies/company-2.png" alt="Company Logo"/>
                    </div>
                    <div className="salary-type col-auto order-sm-3">
                        <span className="salary-range">$7000 - $13000</span>
                        <span className="badge bg-warning text-dark">Part Time</span>
                    </div>
                    <div className="content col">
                        <h6 className="title">Product UI & UX Expert</h6>
                        <ul className="meta">
                            <li><strong className="text-primary">Astha</strong></li>
                            <li><i className="fa fa-map-marker"></i> 2023 Willshire Glen, GA-30009</li>
                        </ul>
                    </div>
                </a>
              
                <a href="/job-single" className="job-list row">
                    <div className="company-logo col-auto">
                        <img src="assets/images/companies/company-3.png" alt="Company Logo"/>
                    </div>
                    <div className="salary-type col-auto order-sm-3">
                        <span className="salary-range">$5000 - $8000</span>
                        <span className="badge bg-danger">Freelance</span>
                    </div>
                    <div className="content col">
                        <h6 className="title">Full Stack Backend Developer</h6>
                        <ul className="meta">
                            <li><strong className="text-primary">Github</strong></li>
                            <li><i className="fa fa-map-marker"></i> 2023 Willshire Glen, GA-30009</li>
                        </ul>
                    </div>
                </a>
               
                <a href="/job-single" className="job-list row">
                    <div className="company-logo col-auto">
                        <img src="assets/images/companies/company-4.png" alt="Company Logo"/>
                    </div>
                    <div className="salary-type col-auto order-sm-3">
                        <span className="salary-range">$7000 - $13000</span>
                        <span className="badge bg-success">Full Time</span>
                    </div>
                    <div className="content col">
                        <h6 className="title">Product UI & UX Expert</h6>
                        <ul className="meta">
                            <li><strong className="text-primary">Medicore</strong></li>
                            <li><i className="fa fa-map-marker"></i> 2023 Willshire Glen, GA-30009</li>
                        </ul>
                    </div>
                </a>
               
                <a href="/job-single" className="job-list row">
                    <div className="company-logo col-auto">
                        <img src="assets/images/companies/company-5.png" alt="Company Logo"/>
                    </div>
                    <div className="salary-type col-auto order-sm-3">
                        <span className="salary-range">$5000 - $8000</span>
                        <span className="badge bg-success">Full Time</span>
                    </div>
                    <div className="content col">
                        <h6 className="title">Full Stack Backend Developer</h6>
                        <ul className="meta">
                            <li><strong className="text-primary">GreenSoul</strong></li>
                            <li><i className="fa fa-map-marker"></i> 2023 Willshire Glen, GA-30009</li>
                        </ul>
                    </div>
                </a>
             

            </div>
          

            <div className="text-center mt-4 mt-lg-5">
                <a href="/job-list" className="btn btn-primary">View All Jobs</a>
            </div>

        </div>
    </div> */}
   
   
   </>
  )
}

export default Job_start
