import React, {useState} from "react";

 const Arry=[
    {
        id:"Dlakhfl",
        fname:"nava",
        lname:"deep",
        age:22,
    },
       {
        id:"Cfnld",
        fname:"harsha",
        lname:"vardhan",
        age:23,
    },
{
        id:"Bhgalk",
        fname:"kedar",
        lname:"nath",
        age:24,
},
        {
        id:"Alkdhgla",
        fname:"nithin",
        lname:"kumar",
        age:25,
},
];
 export const Arryey = () =>{
    const [data, setdata]=useState(Arry)
    const delobj = (cid) =>{
        const newdata=data.filter((eachitem) => {
            return eachitem.id !== cid;
        })
         setdata(newdata);
    }
     return(
        <div>
            {
                Arry.map((Eoboj) =>{
                    const {id, fname, lname, age }=Eoboj;
                    return (
                        <li key={id}>
                            <div>
                                <h1>My First name {fname}</h1>
                                 <h1>My last name {lname}</h1>
                                  <h1>My Age  name {age}</h1>
                                  <button onClick={() =>delobj(id)}>delate me</button>
                            </div>
                        </li>

                    );
                })
            }


        </div>
     )
 }

