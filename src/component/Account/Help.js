import React, { useState } from "react";
import "./help.css";
import Dashnav from "../Dashboard/Dashnav";



   

const faqs = [
  {
    question: "How do I apply for a job?",
    answer: "Go to Job Listings, select a job, and click 'Apply Now'. Fill required details and submit.",
  },
  {
    question: "How can I reset my password?",
    answer: "Go to Settings → Change Password, enter your email, verify OTP, and set a new password.",
  },
  {
    question: "How do I update my profile?",
    answer: "Navigate to Settings → Edit Profile and update your personal and professional details.",
  },
  {
    question: "Is my data secure?",
    answer: "Yes! All your data is encrypted and only shared with recruiters when you apply for jobs.",
  },
];

const Help = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <>
    <Dashnav/>
     <div className=" container col-md-12 ">
           <div className=" row  ">

    <div className="help-container container my-4  border border-1 rounded shadow-m ">
      {/* Search */}
      <div className="help-header">
        <h2>Help & Support</h2>
        <input type="text" placeholder="Search help topics..." />
      </div>

      {/* FAQs */}
      <div className="faq-section">
        {faqs.map((faq, index) => (
          <div key={index} className={`faq-item ${activeIndex === index ? "active" : ""}`}>
            <div className="faq-question" onClick={() => toggleFAQ(index)}>
              <h4>{faq.question}</h4>
              <span>{activeIndex === index ? "−" : "+"}</span>
            </div>
            {activeIndex === index && <p className="faq-answer">{faq.answer}</p>}
          </div>
        ))}
      </div>

      {/* Contact Box */}
      <div className="contact-support">
        <h4>Need More Help?</h4>
        <p>Email us at <a href="mailto:support@kellerjobs.com">support@kellerjobs.com</a></p>
        <button className="chat-btn">💬 Chat with Support</button>
      </div>
    </div>
    </div>
     </div>


   
   
   </>
  )
}

export default Help
