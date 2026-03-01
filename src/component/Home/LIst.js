import React from 'react'


function LIst() {
  return (
    <>
  <div className="page-heading-section section bg-parallax" data-bg-image="assets/images/bg/bg-1.jpg" data-overlay="50">
        <div className="container">
            <div className="page-heading-content text-center">
                <h3 className="title">Browse Jobs</h3>
                <ol className="breadcrumb">
                    <li className="breadcrumb-item"><a href="index.html">Home</a></li>
                    <li className="breadcrumb-item active">Jobs</li>
                </ol>
            </div>
        </div>
    </div>
   
    <div className="section section-padding">
        <div className="container">
            <div className="row mb-n5">

                <div className="col-lg-8 col-12 mb-5 pe-lg-5">


                    <div className="job-list-toolbar">
                        <p>Showing 1 – 10 of 34 results</p>
                        <p>Sort by:
                            <select>
                                <option>Most Recent</option>
                                <option>Top Rated</option>
                                <option>Most Popular</option>
                            </select>
                        </p>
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
                       
                        <a href="/job-single" className="job-list row">
                            <div className="company-logo col-auto">
                                <img src="assets/images/companies/company-6.png" alt="Company Logo"/>
                            </div>
                            <div className="salary-type col-auto order-sm-3">
                                <span className="salary-range">$5000 - $8000</span>
                                <span className="badge bg-success">Full Time</span>
                            </div>
                            <div className="content col">
                                <h6 className="title">Full Stack Backend Developer</h6>
                                <ul className="meta">
                                    <li><strong className="text-primary">HM Foundation</strong></li>
                                    <li><i className="fa fa-map-marker"></i> 2023 Willshire Glen, GA-30009</li>
                                </ul>
                            </div>
                        </a>
                     
                        <a href="/job-single" className="job-list row">
                            <div className="company-logo col-auto">
                                <img src="assets/images/companies/company-7.png" alt="Company Logo"/>
                            </div>
                            <div className="salary-type col-auto order-sm-3">
                                <span className="salary-range">$7000 - $13000</span>
                                <span className="badge bg-warning text-dark">Part Time</span>
                            </div>
                            <div className="content col">
                                <h6 className="title">Product UI & UX Expert</h6>
                                <ul className="meta">
                                    <li><strong className="text-primary">Insuras</strong></li>
                                    <li><i className="fa fa-map-marker"></i> 2023 Willshire Glen, GA-30009</li>
                                </ul>
                            </div>
                        </a>
                        <a href="/job-single" className="job-list row">
                            <div className="company-logo col-auto">
                                <img src="assets/images/companies/company-8.png" alt="Company Logo"/>
                            </div>
                            <div className="salary-type col-auto order-sm-3">
                                <span className="salary-range">$5000 - $8000</span>
                                <span className="badge bg-danger">Freelance</span>
                            </div>
                            <div className="content col">
                                <h6 className="title">Full Stack Backend Developer</h6>
                                <ul className="meta">
                                    <li><strong className="text-primary">Dhub</strong></li>
                                    <li><i className="fa fa-map-marker"></i> 2023 Willshire Glen, GA-30009</li>
                                </ul>
                            </div>
                        </a>
                     
                        <a href="/job-single" className="job-list row">
                            <div className="company-logo col-auto">
                                <img src="assets/images/companies/company-9.png" alt="Company Logo"/>
                            </div>
                            <div className="salary-type col-auto order-sm-3">
                                <span className="salary-range">$7000 - $13000</span>
                                <span className="badge bg-success">Full Time</span>
                            </div>
                            <div className="content col">
                                <h6 className="title">Product UI & UX Expert</h6>
                                <ul className="meta">
                                    <li><strong className="text-primary">Biddanondo</strong></li>
                                    <li><i className="fa fa-map-marker"></i> 2023 Willshire Glen, GA-30009</li>
                                </ul>
                            </div>
                        </a>
                        
                        <a href="/job-single" className="job-list row">
                            <div className="company-logo col-auto">
                                <img src="assets/images/companies/company-10.png" alt="Company Logo"/>
                            </div>
                            <div className="salary-type col-auto order-sm-3">
                                <span className="salary-range">$5000 - $8000</span>
                                <span className="badge bg-success">Full Time</span>
                            </div>
                            <div className="content col">
                                <h6 className="title">Full Stack Backend Developer</h6>
                                <ul className="meta">
                                    <li><strong className="text-primary">Karen</strong></li>
                                    <li><i className="fa fa-map-marker"></i> 2023 Willshire Glen, GA-30009</li>
                                </ul>
                            </div>
                        </a>
                        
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
        


                    <ul className="pagination pagination-center mt-5">
                        <li className="page-item"><a className="page-link" href="#"><i className="fa fa-angle-left"></i></a></li>
                        <li className="page-item active"><a className="page-link" href="#">1</a></li>
                        <li className="page-item"><a className="page-link" href="#">2</a></li>
                        <li className="page-item"><a className="page-link" href="#">3</a></li>
                        <li className="page-item"><a className="page-link" href="#">4</a></li>
                        <li className="page-item"><a className="page-link" href="#"><i className="fa fa-angle-right"></i></a></li>
                    </ul>
                   

                </div>

                <div className="col-lg-4 col-12 mb-5">
                    <div className="sidebar-wrap">
           
                        <div className="sidebar-widget">
                            <div className="inner">
                                <h6 className="title">Search Keywords</h6>
                                <form action="#">
                                    <input className=' border' type="text " placeholder="e.g. web design"/>
                                </form>
                            </div>
                        </div>
                        <div className="sidebar-widget">
                            <div className="inner">
                                <h6 className="title">Category</h6>
                                <form action="#">
                                    <select>
                                        <option value="1">Any category</option>
                                        <option value="2">Web Designer</option>
                                        <option value="3">Web Developer</option>
                                        <option value="4">Graphic Designer</option>
                                        <option value="5">App Developer</option>
                                        <option value="6">UI &amp; UX Expert</option>
                                    </select>
                                </form>
                            </div>
                        </div>
                    
                        <div className="sidebar-widget">
                            <div className="inner">
                                <h6 className="title">Location</h6>
                                <form action="#">
                                    <input className='border' type="text" placeholder="Location"/>
                                </form>
                            </div>
                        </div>
                       
                        <div className="sidebar-widget">
                            <div className="inner">
                                <h6 className="title">Job Type</h6>
                                <form action="#" className="mb-n1">
                                    <div className="custom-control custom-checkbox mb-1">
                                        <input type="checkbox" className="custom-control-input" id="jobtype0"/>
                                        <label className="custom-control-label" for="jobtype0">All type</label>
                                    </div>
                                    <div className="custom-control custom-checkbox mb-1">
                                        <input type="checkbox" className="custom-control-input" id="jobtype1"/>
                                        <label className="custom-control-label" for="jobtype1">Full Time</label>
                                    </div>
                                    <div className="custom-control custom-checkbox mb-1">
                                        <input type="checkbox" className="custom-control-input" id="jobtype2"/>
                                        <label className="custom-control-label" for="jobtype2">Part Time</label>
                                    </div>
                                    <div className="custom-control custom-checkbox mb-1">
                                        <input type="checkbox" className="custom-control-input" id="jobtype3"/>
                                        <label className="custom-control-label" for="jobtype3">Freelance</label>
                                    </div>
                                    <div className="custom-control custom-checkbox mb-1">
                                        <input type="checkbox" className="custom-control-input" id="jobtype4"/>
                                        <label className="custom-control-label" for="jobtype4">Internship</label>
                                    </div>
                                    <div className="custom-control custom-checkbox mb-1">
                                        <input type="checkbox" className="custom-control-input" id="jobtype5"/>
                                        <label className="custom-control-label" for="jobtype5">Temporary</label>
                                    </div>
                                </form>
                            </div>
                        </div>
                       
                        <div className="sidebar-widget">
                            <div className="inner">
                                <h6 className="title">Salary Range</h6>
                                <form action="#">
                                    <input type="text" id="salary-range" name="salary-range" className="range-slider" value="" />
                                </form>
                            </div>
                        </div>
                        
                        <div className="sidebar-widget">
                            <div className="inner">
                                <h6 className="title">Experince</h6>
                                <form action="#" className="mb-n1">
                                    <div className="custom-control custom-radio mb-1">
                                        <input type="radio" className="custom-control-input" name="jobExperince" id="jobExperince0"/>
                                        <label className="custom-control-label" for="jobExperince0">Any Experince</label>
                                    </div>
                                    <div className="custom-control custom-radio mb-1">
                                        <input type="radio" className="custom-control-input" name="jobExperince" id="jobExperince1"/>
                                        <label className="custom-control-label" for="jobExperince1">1 Year to 2 Year</label>
                                    </div>
                                    <div className="custom-control custom-radio mb-1">
                                        <input type="radio" className="custom-control-input" name="jobExperince" id="jobExperince2"/>
                                        <label className="custom-control-label" for="jobExperince2">2 Year to 3 Year</label>
                                    </div>
                                    <div className="custom-control custom-radio mb-1">
                                        <input type="radio" className="custom-control-input" name="jobExperince" id="jobExperince3"/>
                                        <label className="custom-control-label" for="jobExperince3">3 Year to 4 Year</label>
                                    </div>
                                    <div className="custom-control custom-radio mb-1">
                                        <input type="radio" className="custom-control-input" name="jobExperince" id="jobExperince4"/>
                                        <label className="custom-control-label" for="jobExperince4">4 Year to 5 Year</label>
                                    </div>
                                </form>
                            </div>
                        </div>
                       
                        <div className="sidebar-widget">
                            <div className="inner">
                                <h6 className="title">Date Posted</h6>
                                <form action="#" className="mb-n1">
                                    <div className="custom-control custom-radio mb-1">
                                        <input type="radio" className="custom-control-input" name="jobDatePosted" id="jobDatePosted0"/>
                                        <label className="custom-control-label" for="jobDatePosted0">Any Date</label>
                                    </div>
                                    <div className="custom-control custom-radio mb-1">
                                        <input type="radio" className="custom-control-input" name="jobDatePosted" id="jobDatePosted1"/>
                                        <label className="custom-control-label" for="jobDatePosted1">Last Hour</label>
                                    </div>
                                    <div className="custom-control custom-radio mb-1">
                                        <input type="radio" className="custom-control-input" name="jobDatePosted" id="jobDatePosted2"/>
                                        <label className="custom-control-label" for="jobDatePosted2">Last 24 Hours</label>
                                    </div>
                                    <div className="custom-control custom-radio mb-1">
                                        <input type="radio" className="custom-control-input" name="jobDatePosted" id="jobDatePosted3"/>
                                        <label className="custom-control-label" for="jobDatePosted3">Last 7 Days</label>
                                    </div>
                                    <div className="custom-control custom-radio mb-1">
                                        <input type="radio" className="custom-control-input" name="jobDatePosted" id="jobDatePosted4"/>
                                        <label className="custom-control-label" for="jobDatePosted4">Last 14 days</label>
                                    </div>
                                    <div className="custom-control custom-radio mb-1">
                                        <input type="radio" className="custom-control-input" name="jobDatePosted" id="jobDatePosted5"/>
                                        <label className="custom-control-label" for="jobDatePosted5">Last 30 days</label>
                                    </div>
                                </form>
                            </div>
                        </div>
                       
                        <div className="sidebar-widget">
                            <div className="inner">
                                <h6 className="title">Qualification</h6>
                                <form action="#" className="mb-n1">
                                    <div className="custom-control custom-radio mb-1">
                                        <input type="radio" className="custom-control-input" name="jobQualification" id="jobQualification0"/>
                                        <label className="custom-control-label" for="jobQualification0">Matriculation</label>
                                    </div>
                                    <div className="custom-control custom-radio mb-1">
                                        <input type="radio" className="custom-control-input" name="jobQualification" id="jobQualification1"/>
                                        <label className="custom-control-label" for="jobQualification1">Intermidiate</label>
                                    </div>
                                    <div className="custom-control custom-radio mb-1">
                                        <input type="radio" className="custom-control-input" name="jobQualification" id="jobQualification2"/>
                                        <label className="custom-control-label" for="jobQualification2">Gradute</label>
                                    </div>
                                </form>
                            </div>
                        </div>

                    </div>
                </div>
         

            </div>
        </div>
    </div>



    </>
  )
}

export default LIst
