import React, { useState } from "react";


/*const Index = () => {
    const[d_name, l_name]=useState("thota");


    const f_name = () => {
        l_name("harshavardhan");
    };
    const m_name = () => {
        l_name("reddy")
    };
   
    console.log(d_name)


    return(
        <div>
            <button onClick={f_name}>change f name </button>
            <span>{d_name}</span>
             <button onClick={m_name}>change l name</button>
        </div>
    );
}



export default Index;

  /*const f_name = () => {
        l_name((na) => harsha);
    };
      const m_name = () => {
        l_name((na) => vardhan);
    }*/


                                    //varible declaration               

    

    const Hooksp = () =>{
           const d_name={
        f_name:"thota harshavardhan",
        l_name:"reddy",
        age:21,
    };     
        const [n_name, u_name]=useState(d_name);


        const fname = () => {
            u_name ((nv) => ({ 
                ...nv,
                f_name:"thota chenna"
            }));
        };

        const lname = () => {
            u_name ((un) => ({
                ...un,
                l_name:" thptareddy    n"
            }));
        };
          return (
            <div>
                <h5>my name is {n_name.f_name}</h5>
                <button onClick={fname}>change f name</button> 
                <h5>my name is {n_name.l_name}</h5>
                <button onClick={lname}>change l name</button>
                <h5>my age is {n_name.age}</h5>
                 
                
                
            </div>
        );
    }
       
   export default Hooksp; 