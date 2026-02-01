 import React from "react";
 import ReactDom from "react-dom/client";
 import {Todolist} from "./usestate-practie/to-do";

 const rotrender=ReactDom.createRoot(document.getElementById('root'));

 rotrender.render(
    <div>
        <Todolist/>
        </div>
 );