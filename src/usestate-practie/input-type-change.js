/* import React, {useState} from "react";
  
 
  
export const Inputchange = () => {
    const [name, setname]=useState("");
    const [password, setpassword]=useState("");

let  datasave={
            fullname: name,
            privacypassword: password,
        };
    const handlesubmit =(e) => {
        e.preventDefault();
       
         console.log(datasave);
    };
    return(
        <div>
            <form style={{textAlign:"center"}} onSubmit={handlesubmit}>
                <input type="text" id="name" 
                value={name} 
                placeholder="enter your name" 
                onChange={(e) => setname(e.target.value)}/>
                <br/>
                <input type="password" 
                id="password" value={password}
                 placeholder="enter your password"
                 onChange={(e) => setpassword(e.target.value)}/>
                 <br/>    
                <input type="submit" value="submit"/>

            </form> 

        </div>
    );
} */ 




    import React, {useState} from  "react";


    export const Inpchange = () => {
        const [name, setname]=useState("");
        const [email, setemail]=useState("");
        const [pass, setpass]=useState("");
        const handlesubmit = (e) =>{
            e.preventDefault();
            const data={
                Youname: name,
                Youemail: email,
                Youpassword: pass,
            };
            console.log(data);
            };
             return (
            <div>
                <form onSubmit={handlesubmit}>
                    <input type="text"
                    id="f-name"
                    placeholder="Enter your name"
                    required
                    value={name}
                    onChange={(e) => setname(e.target.value)}/>
                    <br/>
                    <input type="email"
                    id="mail"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setemail(e.target.value)}/>
                    <br/>
                    <input type="password"
                    id="password"
                    placeholder="Enter your password"
                    value={pass}
                    onChange={(e) => setpass(e.target.value)}/>
                    <br/>
                    <input type="submit" value="SUBMIT"/>
                </form>
            </div>
        );
    };

    
            