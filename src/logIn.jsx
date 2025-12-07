import { FiEye, FiEyeOff, FiLock, FiMail } from "react-icons/fi";
import React from "react";
const LogIn = () => {
    const [showPass, setShowPass] = React.useState(false);
    const [email, setEmail] = React.useState("");
    const [password, setpassword] = React.useState("");
    const [informPassword, setinformPassword] = React.useState("");
    const [falseInform, setfalseInform] = React.useState(false);
    const [emptyField, setemptyField] = React.useState(false);

    return (
        <div className="min-h-screen flex bg-[#f8f6f5] items-center justify-center p-4">
            <div className="flex max-w-6xl w-full bg-white rounded-2xl overflow-hidden">
                <div className="flex-1 p-8 shadow-xl sm:p-12 lg:p-16 flex flex-col justify-center">
                    <form className="space-y-5">
                        <div className="relative pt-4">
                            <label
                                htmlFor="email"
                                className="absolute top-1 left-8 px-1 text-sm font-medium text-gray-500 bg-white z-10"
                            >
                                Email Address
                            </label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"><FiMail className=" w-5 h-5 " /></span>
                                <input
                                    type="email"
                                    id="email"
                                    placeholder="Enter your email"
                                    autoComplete="off"
                                    className="w-full border border-gray-300 rounded-full px-12 py-3
                           focus:outline-none focus:border-blue-500"
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                            {(
                                <p className="text-red-500 text-sm mt-1 ml-4">{
                                    emptyField&&email.length==0?"this field shouldn't be an empty":""
                                }</p>
                            )}
                        </div>
                        <div className="relative pt-4">
                            <label
                                htmlFor="password"
                                className="absolute top-1 left-8 px-1 text-sm font-medium text-gray-500 bg-white z-10"
                            >
                                Password
                            </label>

                            <div className="relative">
                                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"><FiLock className=" w-5 h-5 " /></span>
                                <input
                                    type={showPass ? "text" : "password"}
                                    id="password"
                                    placeholder="******"
                                    autoComplete="off"
                                    onChange={
                                        
                                       
                                        (e) => {setpassword(e.target.value)}
                                    
                                    }
                                    className="w-full border border-gray-300 rounded-full px-12 py-3
                           focus:outline-none focus:border-blue-500"
                                />
                                <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400" onClick={
                                    () => setShowPass(!showPass)
                                }>
                                    {
                                        showPass ?
                                            <FiEyeOff className="w-5 h-5"></FiEyeOff> :
                                            <FiEye className="w-5 h-5"></FiEye>
                                    }

                                </span>
                            </div>
                            {(
                                <p className="text-red-500 text-sm mt-1 ml-4">{
                                    falseInform?"wrong inform":emptyField&&password.length==0?"this field shouldn't be an empty":""
                                }</p>
                            )}
                        </div>
                        <div className="relative pt-4">
                            <label
                                htmlFor="inform password"
                                className="absolute top-1 left-8 px-1 text-sm font-medium text-gray-500 bg-white z-10"
                            >
                                inform Password
                            </label>

                            <div className="relative">
                                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"><FiLock className=" w-5 h-5 " /></span>
                                <input
                                    type={showPass ? "text" : "password"}
                                    id="inform password"
                                    placeholder="******"
                                    autoComplete="off"
                                    onChange={
                                        (e) =>
                                        setinformPassword(e.target.value)
                                    }
                                    className="w-full border border-gray-300 rounded-full px-12 py-3
                           focus:outline-none focus:border-blue-500"
                                />
                                <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400" onClick={
                                    () => setShowPass(!showPass)
                                }>
                                    {
                                        showPass ?
                                            <FiEyeOff className="w-5 h-5"></FiEyeOff> :
                                            <FiEye className="w-5 h-5"></FiEye>
                                    }

                                </span>
                            </div>
                            {(
                                <p className="text-red-500 text-sm mt-1 ml-4">{
                                    falseInform?"wrong inform":emptyField&&informPassword.length==0?"this field shouldn't be an empty":""
                                }</p>
                            )}
                        </div>
                        <button onClick={()=>{
                            if(password.length==0||email.length==0||informPassword.length==0){
                                setemptyField(true);
                            }
                            if(!password.match(informPassword)){
                                setfalseInform(true);
                            }
                            else{
                                setfalseInform(false);
                            }
                        }} className="w-full bg-[#fad3b9] text-white rounded-full py-3 font-semibold hover:bg-[#f7b88d] duration-300">
                            LogIn
                        </button>
                    </form>

                </div>
            </div>
        </div>
    );

}
export default LogIn 