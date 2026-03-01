import React from 'react'

function Pricing() {
  return (
   <>
   <div className="page-heading-section section bg-parallax" data-bg-image="assets/images/bg/bg-1.jpg" data-overlay="50">
        <div className="container">
            <div className="page-heading-content text-center">
                <h3 className="title">Pricing Plan</h3>
                <ol className="breadcrumb">
                    <li className="breadcrumb-item"><a href="index.html">Home</a></li>
                    <li className="breadcrumb-item active">Pricing Plan</li>
                </ol>
            </div>
        </div>
    </div>
   
    <div className="section section-padding">
        <div className="container">

           
            <div className="pricing-wrap row">

      
                <div className="col-lg-4 col-md-6 col-sm-8 col-12 mx-auto">
                    <div className="pricing">
                        <div className="inner">

                            <div className="head">
                                <span className="title">Basic</span>
                                <h2 className="price"><sup>$</sup>0<sup>.00</sup></h2>
                                <span className="duration">Per Month</span>
                            </div>

                            <div className="body">
                                <ul>
                                    <li>1 job posting</li>
                                    <li>0 featured job</li>
                                    <li>Job displayed for 15 days</li>
                                    <li>Email Support</li>
                                </ul>
                            </div>

                            <div className="foot">
                                <button className="btn">Buy Now</button>
                            </div>

                        </div>
                    </div>
                </div>
                
                <div className="col-lg-4 col-md-6 col-sm-8 col-12 mx-auto">
                    <div className="pricing">
                        <div className="inner">

                            <div className="head">
                                <span className="title">Standard</span>
                                <h2 className="price"><sup>$</sup>10<sup>.99</sup></h2>
                                <span className="duration">Per Month</span>
                            </div>

                            <div className="body">
                                <ul>
                                    <li>5 job posting</li>
                                    <li>1 featured job</li>
                                    <li>Job displayed for 30 days</li>
                                    <li>Premium Support 24/7</li>
                                </ul>
                            </div>

                            <div className="foot">
                                <button className="btn">Buy Now</button>
                            </div>

                        </div>
                    </div>
                </div>
               
                <div className="col-lg-4 col-md-6 col-sm-8 col-12 mx-auto">
                    <div className="pricing">
                        <div className="inner">

                            <div className="head">
                                <span className="title">Professional</span>
                                <h2 className="price"><sup>$</sup>25<sup>.99</sup></h2>
                                <span className="duration">Per Month</span>
                            </div>

                            <div className="body">
                                <ul>
                                    <li>15 job posting</li>
                                    <li>4 featured job</li>
                                    <li>Job displayed for 60 days</li>
                                    <li>Premium Support 24/7</li>
                                </ul>
                            </div>

                            <div className="foot">
                                <button className="btn">Buy Now</button>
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

export default Pricing
