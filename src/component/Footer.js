import React from "react";

function Footer() {
  return (
    <>

     <div className="footer-top-section section">
        <div className="container">
            <div className="footer-widget-wrap row">

                
                <div className="col-lg-3 col-sm-6 col-12">
                    <div className="footer-widget">
                        <div className="footer-widget-about">
                            <img src="assets/images/logo/jobmitr.png" alt="" style={{height:"4.rem",width:"12.2rem"}}/>
                            <p>Lorem ipsum dolor sit amet consecte tur adipisicing elit. Maiores officiis quod quo id inventore quis.</p>

                            <ul className="footer-socail">
                                <li><a target="_blank" rel="noopener" href="https://www.facebook.com/" className="fa fa-facebook"></a></li>
                                <li><a target="_blank" rel="noopener" href="https://www.twitter.com/" className="fa fa-twitter"></a></li>
                                <li><a target="_blank" rel="noopener" href="https://www.linkedin.com/" className="fa fa-linkedin"></a></li>
                                <li><a target="_blank" rel="noopener" href="https://www.pinterest.com/" className="fa fa-pinterest-p"></a></li>
                            </ul>
                        </div>
                    </div>
                </div>
             
                <div className="col-lg-3 col-sm-6 col-12">
                    <div className="footer-widget">
                        <h6 className="title">Quick links</h6>
                        <div className="footer-widget-link">
                            <ul>
                                <li><a href="create-job.html">Post New Job</a></li>
                                <li><a href="job-list.html">Jobs List</a></li>
                                <li><a href="job-list.html">Candidate List</a></li>
                                <li><a href="job-list.html">Employer List</a></li>
                                <li><a href="job-list.html">Browse Categories</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            
                <div className="col-lg-3 col-sm-6 col-12">
                    <div className="footer-widget">
                        <h6 className="title">Tranding Jobs</h6>
                        <div className="footer-widget-link">
                            <ul>
                                <li><a href="contact.html">Designer</a></li>
                                <li><a href="contact.html">UI & UX Expert</a></li>
                                <li><a href="contact.html">Develpoer</a></li>
                                <li><a href="contact.html">iOS developer</a></li>
                                <li><a href="contact.html">Front-End developer</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
 

               
                <div className="col-lg-3 col-sm-6 col-12">
                    <div className="footer-widget">
                        <h6 className="title">Newsletter</h6>
                        <div className="footer-widget-newsletter">
                            <p>Subscribe to Lawson to get all latest Job, Resume, Company Listing & Blog post to stay update.</p>
                            <form id="mc-form" className="mc-form">
                                <input id="mc-email" autocomplete="off" type="email" placeholder="Enter your e-mail address"/>
                                <button id="mc-submit" className="btn"><i className="fa fa-envelop-o"></i></button>
                            </form>
          
                            <div className="mailchimp-alerts text-centre">
                                <div className="mailchimp-submitting"></div>
                                <div className="mailchimp-success text-success"></div>
                                <div className="mailchimp-error text-danger"></div>
                            </div>
                        </div>
                    </div>
                </div>
        

            </div>
        </div>
    </div>
     <footer className="bg-dark text-white text-center py-3">
      <p>© 2025 My Website. All Rights Reserved.</p>
    </footer>
    
    
    </>
   
  );
}

export default Footer;
