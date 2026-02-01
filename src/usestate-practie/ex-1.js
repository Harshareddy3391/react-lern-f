 // chat gpt 
/*
const Showdata = () => {
  const [show, setShow] = useState(false);

  const hbutton = () => {
    setShow(false);
  };

  return (
    <div>
      <button onClick={() => setShow(true)}>show</button>
      <button onClick={hbutton}>hide</button>
      {show && (
        <div>
          <h2>Hello Vardhan 😄</h2>
          <p>This data will show and hide using useState.</p>
        </div>
      )}
    </div>
  );
};

export default Showdata;*/






// my code

/*
import React, { useState } from "react";


 export const Showdata = () => {
    const [showdata, setshowdata]=useState(false);
    const showbutton = () => {
        setshowdata (true);
    }
    

    return(
        <div>
            <button onClick={showbutton}>Showdata</button>
              <button onClick={() => setshowdata(false)}>Hidedata</button>
              {showdata && (
                <div>
                    <italic>Hello Vardhan 😄</italic>
                </div>
              )}
              
        </div>
    );
}*/


// BY USING TURNARY OPERATOR chat gpt
/*import React, { useState } from "react";

export const Showdata = () => {
  const [show, setShow] = useState(false);

  return (
    <div>
      <button onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"}
      </button>

      {show ? <h2>Hello Vardhan 😄</h2> : <h2>No Data</h2>}
    </div>
  );
};*/

// MY CODE BY USING TURNARY OPERATOR 
/*import React, { useState } from "react";

export const Showdata = () => {
  const [show,setshow]=useState(false);

  return(
    <div>
      <button onClick={() => setshow(!show)}>{show ? "hide data" : "show data"}</button>
      {show ? <h4>hey harsha ur data visble</h4> : <h3>no data</h3>}
    </div>
  );
};
*/


import React, { useState } from "react";
 
export const Showdata = ( ) => {
  const [show, setshow]=useState(false);

  return(
    <div>
      <button onClick={() => setshow(!show)}>{show ? "SHOWDATA" : "HIDEDATA"}</button>

      {show ? <h1> hey vardhan ur data visible </h1> : <h2> no data</h2>}
    </div>
  );
}
