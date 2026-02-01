/*import React, {useState} from "react";  




export const Todolist = () => {
    const [task, settask]=useState(
        {
        fname: "hii",
        id: "fdad",
        }
    );

    const handletask = (e) =>{
       settask({
        ...task,
        fname: e.target.value,
       })

    }
    console.log(settask);

    return (
        <div>
            

            <form>
                <input type="text"
                id="task"
                placeholder="enter your task"
                value={task.fname}
                onChange={handletask}/>
                <br/>
                < input type="submit" value="Add"/>
                
            </form>
             </div>
    );

}; */


/*import React, {useState} from "react";
    


export const Todo= () => {

    const temlist=[
        {fname : "hello vardhan ",
        id : "as ",
        },
            {
            fname : "hello world ",
            id : "ad ",
            }
    ]
    const [list, setlist]=useState(temlist)
    const [task, settask]=useState(
        {
            fname : " ",
            id : " ",
        }
    );
    const handletask = (e) =>{
        settask({
            ...task,
            fname: e.target.value,
            
        })
         

    }



    return(

        <div>
            <form>

                <input type="text"
                id="task-t"
                required
                placeholder="enter your task "
                value={task.id}
                onChange={handletask}/>

                <input type="submit" value="Add Task"/>
            </form>
            </div>

            
            <hr></hr>
           <div>
            {
                list.map((item) =>{
                    const {fname, id}=item;
                    return(
                        <div key={id}>
                            <h3>{fname}</h3>
                        </div>

                    );
                })
            };
        </div>


    );
}*/


// up wrong code 




/*
import React, {useState} from "react";

export const Todo = () => {

    const [list, setlist]= useState([]);

    const [task, settask]= useState({
        message : "",
        id : "",
    })


    const handletask =(e) => {
        settask({
            ...task,
            fname: e.target.value,
        })
    }
    const handleform = (e) => {
        e.preventDefault();


    }
         
    }



    return(
        <div>
            <form >

                <input type="text"
                id="task-t"
                placeholder="enter you list"
                value={task.fname}
                onChange={handletask}/>
                <input
                 onClick={handleform}
                type="submit" value="add task"
                 />
                </form>
        <hr />
                <div>
                    {
                        list.map((item) => {
                            const {message, id}=item;
                            return(
                                <div key={id}>
                                    <h1> {message} </h1>
                                    <button>Delete</button>
                                     
                                    <button>Edit</button>
                                </div>
                            );
                        })
                    }
                </div>

              
        </div>
    );
};

*/

//to do practice
/*
 import React, {useState} from "react";



 export const Todo = () => {
    const [list, setlist]= useState("");

    const [todos, settodos]= useState([]);

    const handlechange = (e) => {
        setlist(e.target.value);
    }
    const submithandle = (e) => {
        e.preventDefault();
       const newdata = [...todos, list];
       settodos(newdata);
       setlist("");
    }


    return(
        <center>
             <form onSubmit={submithandle}>
                <input type="text"
                id="task-t"
                placeholder="enter your task"
                value={list}
                onChange={handlechange}/>
                <input type="submit" value="Add Task"/>

                </form>

                <div>
                    {
                        todos.map((item) => {

                            const {id}=item;
                            return(
                                <div key={id}>
                                    <h1> {item} </h1>
                                    </div>
                            );
                        })
                    }
                </div>
        </center>
    );
 } */



    //practice 
/*import React, { useState } from "react";

export const Todo = () => {
  const [task, settask] = useState("");
  const [lists, setlists] = useState([]);

  const handleform = (e) => {
    e.preventDefault();

    const newItem = {
      fname: task,
      id: Date.now(),
    };

    setlists([...lists, newItem]);
    settask("");
  };
  const handlebutton = (id) => {
    const newlist = lists.filter((item) => item.id !== id);
    setlists(newlist);
  };



 

   
  return (
    <div>
      <form onSubmit={handleform}>
        <input
          type="text"
          placeholder="enter your name"
          value={task}
          id="task"
          onChange={(e) => settask(e.target.value)}
        />

        <input type="submit" value="add task your list" />
      </form>

      <hr />
        {
            lists.length ===0 && <h2> no items your list </h2>
        }

      <ul>
        {lists.map((item) => {
          return (
            <li key={item.id}>
              <h3>{item.fname}</h3>
              <button onClick={() =>handlebutton(item.id)}>Delete</button>
              <button>Edit</button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};*/



// practice it s chat gpt

/*import React, { useState } from "react";

export const Todo = () => {
  const [task, settask] = useState("");
  const [lists, setlists] = useState([]);

  const [edit, setedit] = useState({
    editstate: false,
    id: null,
  });

  const handleform = (e) => {
    e.preventDefault();

    // ✅ EDIT MODE
    if (edit.editstate) {
      const updatedLists = lists.map((item) =>
        item.id === edit.id ? { ...item, fname: task } : item
      );

      setlists(updatedLists);
      settask("");
      setedit({ editstate: false, id: null });
    }
    // ✅ ADD MODE
    else {
      setlists([...lists, { fname: task, id: Date.now() }]);
      settask("");
    }
  };

  const handlesubmit = (id) => {
    const newdata = lists.filter((item) => item.id !== id);
    setlists(newdata);
  };

  const handleedit = (id) => {
    const edittext = lists.find((item) => item.id === id);

    // ✅ put old text inside input
    settask(edittext.fname);

    // ✅ enable edit mode
    setedit({
      editstate: true,
      id: id,
    });
  };

  return (
    <center>
      <form onSubmit={handleform}>
        <input
          type="text"
          placeholder="Enter your list"
          value={task}
          id="task"
          required
          onChange={(e) => settask(e.target.value)}
        />

        <input type="submit" value={edit.editstate ? "EDIT TASK" : "ADD TASK"} />
      </form>

      <hr />

      {lists.length === 0 && <h2>No items in your list</h2>}

      {lists.map((item) => {
        return (
          <div key={item.id}>
            <h4>{item.fname}</h4>
            <button onClick={() => handlesubmit(item.id)}>Delete</button>
            <button onClick={() => handleedit(item.id)}>Edit</button>
          </div>
        );
      })}
    </center>
  );
};*/




//PRACTICE  AGAIN


import React, {useState} from "react";


export const Todolist = () =>{


    //search box input here
    const [search, setsearch]=useState("");

    //out put list
    const [list, setlist]= useState([]);

    //editing

    const [edit, setedit]=useState({
        editsate : false,
    })





    //form submiting

    const handlesubmit =(e) => {
        e.preventDefault();
        setsearch("");

        const newsubmitdata={
            firstname : search,
            id : Date.now()
        };

        setlist([...list, newsubmitdata])
        
    }

    //DELETE BUTTON

    const handledelete = (id) =>{
        const datafilter = (list.filter((item) => item.id !== id))

        setlist(datafilter)
    }


    //EDITING 

    const handleedit = (firstname) => {
       const neweditdata =({

        ...edit,
        firstname: firstname,
        editsate : true,
       }) 
       setedit(neweditdata)


       }
    
    
    return(
        <center>
            <form onSubmit={handlesubmit}>
                <input type="text"
                placeholder="Enter your todo list here"
                id="task"
                value={search}
                required
                onChange={(e) => setsearch(e.target.value)}/>
                {
                    edit.editstate ? <input type="submit" value="ADD TASK"/> : <input type="submit" value="UPDATE TASK"/>

                }

                 
            </form>
            <hr></hr>

            {
                list.length === 0 && <h6> there is no data</h6>
            }


            {
                list.map((item,index)=> {
                    return(
                        <div key={index}>
                            <h5>{item.firstname}</h5>
                            <button onClick={() =>handledelete(item.id)}> DELETE</button>
                            <button onClick= {() =>handleedit(item.firstname)}>EDIT TASK</button>
                        </div>
                    )
                })
            }
        </center>
    );

}