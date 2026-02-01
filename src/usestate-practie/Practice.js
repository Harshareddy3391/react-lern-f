/*import React from "react";
import { userdata } from "./user_data";

export const Index = () => {
  return (
    <div>
      <ul>
        {userdata.map((Eachitem) => {
          const { id, fname, lname, age } = Eachitem;

          return (
            <li key={id}>
              <h1>
                MY First Name is <strong>{fname}</strong>
              </h1>
              <h1>
                MY Last Name is <strong>{lname}</strong>
              </h1>
              <h1>
                MY Age is <strong>{age}</strong>
              </h1>
              <button>delete data</button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};*/



import React, { useState } from "react";

import userdataa from "./userdata";

 

export const Datau = () =>{

  const [name, setname]=useState(userdataa);

  const delatedata = (cid) =>{
     console.log(cid)
  };
  return(
    <div>
      {
        name.map((Eachobj) =>{
          const {id, lname, fname, age}=Eachobj;
          return(
         <div key={id}>
              <h5>my first name:<strong>{fname}</strong> </h5>
              <h5>my last name:<strong>{lname}</strong> </h5>
              <h5>age:<strong>{age}</strong> </h5>
               <button onClick={() => delatedata(id)}style={{cursor:"pointer"}}> DELATE DATA</button>
          

              </div>
              
              
          );
        })
      }
      </div>
  );

};