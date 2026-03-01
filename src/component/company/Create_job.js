import React from 'react'


function Create_job() {
  return (
   <>
   
   <div className="page-heading-section section bg-parallax" data-bg-image="assets/images/bg/bg-1.jpg" data-overlay="50">
        <div className="container">
            <div className="page-heading-content text-center">
                <h3 className="title">Add a new job</h3>
                <ol className="breadcrumb">
                    <li className="breadcrumb-item"><a href="index.html">Home</a></li>
                    <li className="breadcrumb-item"><a href="company-list.html">Companies</a></li>
                    <li className="breadcrumb-item active">Create Job</li>
                </ol>
            </div>
        </div>
    </div>
  
    <div className="section section-padding">
        <div className="container">
            <div className="row">
                <div className="create-job-form col-lg-10 mx-auto">
                    <form action="#">
                        <div className="row mb-n3">
                            <div className="col-md-6 col-12 mb-3">
                                <label for="jobTitle">Job Title</label>
                                <input type="text" id="jobTitle" placeholder="e.g. web design"/>
                            </div>
                            <div className="col-md-6 col-12 mb-3">
                                <label for="applicationDeadline">Application Deadline</label>
                                <input type="text" id="applicationDeadline" placeholder="12/24/2022"/>
                            </div>
                            <div className="col-md-6 col-12 mb-3">
                                <label for="jobType">Job Type</label>
                                <select id="jobType">
                                    <option value="type1">Full Time</option>
                                    <option value="type2">Part Time</option>
                                    <option value="type3">Freelance</option>
                                </select>
                            </div>
                            <div className="col-md-6 col-12 mb-3">
                                <label for="jobCategory">Job Category</label>
                                <select id="jobCategory">
                                    <option value="type1">Web Design</option>
                                    <option value="type2">Ui Ux Design</option>
                                    <option value="type3">WordPress Developer</option>
                                    <option value="type4">React Developer</option>
                                </select>
                            </div>
                            <div className="col-md-6 col-12 mb-3">
                                <label for="salaryRange">Salary Range</label>
                                <input type="text" id="salaryRange" placeholder="5k-8k"/>
                            </div>
                            <div className="col-md-6 col-12 mb-3">
                                <label for="jobGender">Gender</label>
                                <select id="jobGender">
                                    <option value="type1">Any</option>
                                    <option value="type2">Male</option>
                                    <option value="type3">Female</option>
                                </select>
                            </div>
                            <div className="col-md-6 col-12 mb-3">
                                <label for="jobExperience">Experience</label>
                                <select id="jobExperience">
                                    <option value="type1">1 Year to 2 Year</option>
                                    <option value="type2">2 Year to 3 Year</option>
                                    <option value="type3">3 Year to 4 Year</option>
                                    <option value="type4">4 Year to 5 Year</option>
                                </select>
                            </div>
                            <div className="col-md-6 col-12 mb-3">
                                <label for="jobEducation">Education</label>
                                <select id="jobEducation">
                                    <option>Postdoc</option>
                                    <option>Ph.D.</option>
                                    <option>Master</option>
                                    <option>Bachelor</option>
                                </select>
                            </div>
                            <div className="col-12 mb-3">
                                <label for="jobDescription">Description</label>
                                <textarea id="jobDescription" rows="5"></textarea>
                            </div>
                            <div className="col-12 mb-3">
                                <button type="submit" className="btn btn-primary px-5">Post Job</button>
                            </div>
                        </div>
                        <div className="row"></div>
                    </form>
                </div>
            </div>
        </div>
    </div>
   
   </>
  )
}

export default Create_job
