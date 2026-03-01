
import React, { useState } from "react";
import { FaComments } from "react-icons/fa";
import Dashnav from "./Dashnav";
function Messages() {

    const [filter, setFilter] = useState("Inbox");
    const messages = [
        { id: 1, from: "", text: "Welcome to the dashboard!" },
        // { id: 2, from: "Support", text: "Your ticket has been resolved." },
        // { id: 3, from: "Manager", text: "Meeting scheduled at 3 PM." },
    ];

    return (



        <>
            <Dashnav />
            


            <div className=" container  col-md-12 p-4 ">
                <div className=" row ">


                    {/* <h2 className="text-xl font-bold mb-4">Messages</h2> */}
                    <div className=" col-md-4 space-y-4 " >
                        {messages.map((msg) => (
                            <div key={msg.id} className="p-3 border border-2 rounded shadow-sm" style={{ height: "30rem" }}>
                                <p className="font-semibold"></p>

                                <div className=" flex h-screen bg-gray-100">
                  
                                    <div className="w-1/4 bg-white border-r p-4">
                                        <div className="flex items-center justify-between mb-4">
                          
                                            <h4 className="text-lg font-bold">Messages</h4>

                                          
                                            {/* <div className="flex items-center">
                                                <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
                                                <span className="text-green-700 text-sm font-medium">Online</span>
                                            </div> */}
                                        </div>


                                 
                                        <select
                                            value={filter}
                                            onChange={(e) => setFilter(e.target.value)}
                                            className="w-full border rounded p-2">
                                        
                                            <option>Inbox</option>
                                            <option>Spam</option>
                                            <option>Archived</option>
                                        </select>
                                    </div>

                                  
                                </div>
                        
                            </div>
                        ))}
                    </div>




                    <div className=" col-md-8 space-y-4 " style={{ height: "100px" }}>
                        {messages.map((msg) => (
                            <div key={msg.id} className="p-3 border border-2 rounded shadow-m" style={{ height: "30rem" }}>
                                <p className="font-semibold">{msg.from}</p>


                                {/* Right Chat Area */}
                                <div className="flex-1 flex items-center justify-center">
                                    <div className="text-center">
                                        <FaComments size={60} className="mx-auto text-gray-400 mb-4" />
                                        <h2 className="text-2xl font-semibold text-gray-700">
                                            Welcome to Messages
                                        </h2>
                                        <p className="text-gray-500 mt-2">
                                            When someone contacts you, messages will appear here.
                                        </p>
                                    </div>
                                </div>

                                {/* <p> <br /> {msg.text}</p> */}
                            </div>
                        ))}
                    </div>











                </div>
            </div>
        </>
    );
}

export default Messages;
