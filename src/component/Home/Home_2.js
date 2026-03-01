import React from 'react'

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


function Home_2() {
  return (
   <>
   
   <div class="slider-section section">
        <div class="slide-item-2 bg-parallax" data-bg-image="assets/images/slider/slider-2.jpg" data-overlay="50">
            <div class="container">
                <div class="slider-content-2 text-start">
                    <h2 class="title">Find Your Next Job</h2>
                    <p>More then <span>1,524</span> job listed here.</p>
                </div>

            
                <div class="job-search-form-2">
                    <form action="#">
                        <div class="row gx-0 mb-n2 mb-sm-n0">

                            <div class="col-lg-auto col-sm-6 col-12 flex-grow-1 mb-2 mb-sm-0">
                                <input type="text" placeholder="e.g. web design"/>
                            </div>

                            <div class="col-lg-auto col-sm-6 col-12 flex-grow-1 mb-2 mb-sm-0">
                                <input type="text" placeholder="Location"/>
                            </div>

                            <div class="col-lg-auto col-sm-6 col-12 flex-grow-1 mb-2 mb-sm-0">
                                <select>
                                    <option value="1">Any category</option>
                                    <option value="2">Web Designer</option>
                                    <option value="3">Web Developer</option>
                                    <option value="4">Graphic Designer</option>
                                    <option value="5">App Developer</option>
                                    <option value="6">UI &amp; UX Expert</option>
                                </select>
                            </div>

                            <div class="col-lg-auto col-sm-6 col-12 flex-grow-1 mb-2 mb-sm-0">
                                <button class="btn btn-primary">Search</button>
                            </div>

                        </div>
                    </form>
                </div>


            </div>
        </div>
    </div>



    
    <div class="section section-padding  pb-0">
        <div class="container">
            <div class="section-title">
                <h3 class="title">Popular Categories</h3>
                <p>Here's the categories getting most view on the website.</p>
            </div>

            <div class="job-category-slider col-md-12 d-flex slick-space">

                <a href="#" class="job-category bg-primary">
                    <div class="inner">
                        <i class="flaticon-development"></i>
                        <h6 class="title">Development</h6>
                    </div>
                </a>

                <a href="#" class="job-category bg-secondary">
                    <div class="inner">
                        <i class="flaticon-design"></i>
                        <h6 class="title">Design</h6>
                    </div>
                </a>

                <a href="#" class="job-category bg-success">
                    <div class="inner">
                        <i class="flaticon-multimedia"></i>
                        <h6 class="title">Multimedia</h6>
                    </div>
                </a>

                <a href="#" class="job-category bg-danger">
                    <div class="inner">
                        <i class="flaticon-finance"></i>
                        <h6 class="title">Finance</h6>
                    </div>
                </a>

                <a href="#" class="job-category bg-warning">
                    <div class="inner">
                        <i class="flaticon-networking"></i>
                        <h6 class="title">Networking</h6>
                    </div>
                </a>

                <a href="#" class="job-category bg-info">
                    <div class="inner">
                        <i class="flaticon-photography"></i>
                        <h6 class="title">Photography</h6>
                    </div>
                </a>

                <a href="#" class="job-category bg-primary">
                    <div class="inner">
                        <i class="flaticon-education"></i>
                        <h6 class="title">Education</h6>
                    </div>
                </a>

                <a href="#" class="job-category bg-secondary">
                    <div class="inner">
                        <i class="flaticon-research"></i>
                        <h6 class="title">Research</h6>
                    </div>
                </a>

                <a href="#" class="job-category bg-success">
                    <div class="inner">
                        <i class="flaticon-medical"></i>
                        <h6 class="title">Medical</h6>
                    </div>
                </a>

                <a href="#" class="job-category bg-danger">
                    <div class="inner">
                        <i class="flaticon-government"></i>
                        <h6 class="title">Government</h6>
                    </div>
                </a>

            </div>


        </div>
    </div>

     <div class="section section-padding">
        <div class="container">
            <div class="section-title">
                <h2 class="title">Latest Jobs</h2>
                <p>Here's the most recent job listed on the website.</p>
            </div>

           
            <div class="job-list-wrap">

     
                <a href="job-single.html" class="job-list row">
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
               
                <a href="job-single.html" class="job-list row">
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
                
                <a href="job-single.html" class="job-list row">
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
               
                <a href="job-single.html" class="job-list row">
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
              
                <a href="job-single.html" class="job-list row">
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
                <a href="job-list.html" class="btn btn-primary">View All Jobs</a>
            </div>

        </div>
    </div>



 <div class="section section-padding bg-parallax" data-bg-image="assets/images/bg/bg-1.jpg" data-overlay="50">
        <div class="container">
            <div class="funfact-wrap row">

               
                <div class="funfact col-md-3 col-sm-6 col-12">
                    <span class="counter">1354</span>
                    <span class="title">Job Post</span>
                </div>
               
                <div class="funfact col-md-3 col-sm-6 col-12">
                    <span class="counter">1741</span>
                    <span class="title">Members</span>
                </div>
               
                <div class="funfact col-md-3 col-sm-6 col-12">
                    <span class="counter">1204</span>
                    <span class="title">Resume</span>
                </div>
                
                <div class="funfact col-md-3 col-sm-6 col-12">
                    <span class="counter">142</span>
                    <span class="title">Company</span>
                </div>
                

            </div>
        </div>
    </div>
   <div class="section section-padding pb-0">
        <div class="container">
            <div class="row align-items-center">

               
                <div class="col-md-8 col-12">
                    <div class="app-content">
                        <h2 class="title fw-700">Get Our Latest <br/>Keller App</h2>
                        <p class="lead">Searching for jobs never been that easy. Now you can find job matched your career expectation</p>
                        <div class="d-flex flex-wrap m-n2">
                            <a href="#" class="btn btn-primary m-2"><i class="fa fa-android me-2"></i> Google Play</a>
                            <a href="#" class="btn btn-primary m-2"><i class="fa fa-apple me-2"></i> App Store</a>
                        </div>
                    </div>
                </div>
                

                <div class="col-md-4 col-12 align-self-end">
                    <div class="app-image">
                        <img src="assets/images/app/app-1.png" alt="App Image"/>
                    </div>
                </div>
             

            </div>
        </div>
    </div>
 <div class="section section-padding bg-gray">
        <div class="container col-md-12">
            <div class="section-title">
                <h2 class="title">Pricing</h2>
                <p>Choose a plan that fits your needs</p>
            </div>

        
            <div class="pricing-wrap row">

                <div class="col-lg-4  col-sm-8 col-12 mx-auto">
                    <div class="pricing">
                        <div class="inner">

                            <div class="head">
                                <span class="title">Basic</span>
                                <h2 class="price"><sup>$</sup>0<sup>.00</sup></h2>
                                <span class="duration">Per Month</span>
                            </div>

                            <div class="body">
                                <ul>
                                    <li>1 job posting</li>
                                    <li>0 featured job</li>
                                    <li>Job displayed for 15 days</li>
                                    <li>Email Support</li>
                                </ul>
                            </div>

                            <div class="foot">
                                <button class="btn">Buy Now</button>
                            </div>

                        </div>
                    </div>
                </div>
               
                <div class="col-lg-4 col-md-6 col-sm-8 col-12 mx-auto">
                    <div class="pricing">
                        <div class="inner">

                            <div class="head">
                                <span class="title">Standard</span>
                                <h2 class="price"><sup>$</sup>10<sup>.99</sup></h2>
                                <span class="duration">Per Month</span>
                            </div>

                            <div class="body">
                                <ul>
                                    <li>5 job posting</li>
                                    <li>1 featured job</li>
                                    <li>Job displayed for 30 days</li>
                                    <li>Premium Support 24/7</li>
                                </ul>
                            </div>

                            <div class="foot">
                                <button class="btn">Buy Now</button>
                            </div>

                        </div>
                    </div>
                </div>
                
               
                <div class="col-lg-4 col-md-6 col-sm-8 col-12 mx-auto">
                    <div class="pricing">
                        <div class="inner">

                            <div class="head">
                                <span class="title">Professional</span>
                                <h2 class="price"><sup>$</sup>25<sup>.99</sup></h2>
                                <span class="duration">Per Month</span>
                            </div>

                            <div class="body">
                                <ul>
                                    <li>15 job posting</li>
                                    <li>4 featured job</li>
                                    <li>Job displayed for 60 days</li>
                                    <li>Premium Support 24/7</li>
                                </ul>
                            </div>

                            <div class="foot">
                                <button class="btn">Buy Now</button>
                            </div>

                        </div>
                    </div>
                </div>
             

            </div>
            

        </div>
    </div>





     <div class="section section-padding">
        <div class="container ">

            <div class="section-title">
                <h3 class="title">Our Blog</h3>
                <p>Get more tips & tricks from out blog post.</p>
            </div>

           
            <div class="blog-slider slick-space  d-flex col-md-12">

               
                <div class="blog col-md-4">
                    <div class="media">
                        <a href="blog-single.html"><img src="assets/images/blog/blog-1.jpg" alt=""/></a>
                    </div>
                    <div class="content">
                        <h6 class="title"><a href="blog-single.html">The Top 5 Job Interview Questions For IT Professional</a></h6>
                        <ul class="meta">
                            <li>Posted on 25 Jan, 2023</li>
                            <li><a href="#">3 Comments</a></li>
                        </ul>
                        <div class="desc">
                            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Praesentium fugiat fugit voluptates ut rem vitae.</p>
                        </div>
                        <a href="blog-single.html" class="read-more">Read More <i class="fa fa-angle-right"></i></a>
                    </div>
                </div>
               
                <div class="blog col-md-4">
                    <div class="media">
                        <a href="blog-single.html"><img src="assets/images/blog/blog-2.jpg" alt=""/></a>
                    </div>
                    <div class="content">
                        <h6 class="title"><a href="blog-single.html">7 Careers To Consider If You Love Traveling</a></h6>
                        <ul class="meta">
                            <li>Posted on 25 Jan, 2023</li>
                            <li><a href="#">3 Comments</a></li>
                        </ul>
                        <div class="desc">
                            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Praesentium fugiat fugit voluptates ut rem vitae.</p>
                        </div>
                        <a href="blog-single.html" class="read-more">Read More <i class="fa fa-angle-right"></i></a>
                    </div>
                </div>
               
                <div class="blog col-md-4">
                    <div class="media">
                        <a href="blog-single.html"><img src="assets/images/blog/blog-3.jpg" alt=""/></a>
                    </div>
                    <div class="content">
                        <h6 class="title"><a href="blog-single.html">When the Perfect Candidate Turns Out To Be an Imperfect Fit</a></h6>
                        <ul class="meta">
                            <li>Posted on 25 Jan, 2023</li>
                            <li><a href="#">3 Comments</a></li>
                        </ul>
                        <div class="desc">
                            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Praesentium fugiat fugit voluptates ut rem vitae.</p>
                        </div>
                        <a href="blog-single.html" class="read-more">Read More <i class="fa fa-angle-right"></i></a>
                    </div>
                </div>
         

            </div>
           

        </div>
    </div>
    
   
   </>
  )
}

export default Home_2
