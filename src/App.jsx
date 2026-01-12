import { useState } from "react";

const App = () => {
  const [title, settitle] = useState("");
  const [details, setdetails] = useState("");

  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    console.log("form submited");
    console.log(title, details);

    const copyTask = [...task];
    copyTask.push({ title, details });
    setTask(copyTask);
    console.log("Task Info ", copyTask);
    settitle('')
    setdetails("")
  };

  const deleteTask = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx,1);
    setTask(copyTask);
  };

  const editTask=(idx)=>{
    const copyTask=[...task];
    copyTask.at(idx.title,idx.details)
    setTask(copyTask)
  }
  return (
    <div className="h-screen  lg:flex bg-black text-white ">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submitHandler(e);
        }}
        className="flex gap-4 bg-gray-600  flex-col lg:w-1/2 p-10 items-start"
      >
        <h1 className="text-4xl font-bold ">Add Notes</h1>
        <input
          type="text"
          placeholder="Enter notes Heading"
          className="px-2 py-2 font-medium w-full rounded border-2 outline-none "
          value={title}
          onChange={(e) => settitle(e.target.value)}
          
        />

        <textarea
          className="px-2 h-32  font-medium py-2 w-full rounded border-2 outline-none "
          type="text"
          placeholder="Enter details"
          value={details}
          onChange={(e) => setdetails(e.target.value)}
        />
        <button className="bg-white active:bg-gray-500 w-full font-medium text-black px-5 py-2   rounded">
          Add Notes
        </button>

        {/* <img
          className="h-52 "
          src="https://www.pngmart.com/files/7/Note-PNG-Photos.png"
        ></img> */}
      </form>
      <div className="lg:w-1/2 lg:border-l-2 bg-amber-300 p-10 ">
        <h1 className="text-4xl font-bold ">Recent Notes</h1>
        <div className="flex flex-wrap items-start justify-start gap-5 mt-6  h-full overflow-auto ">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="  h-52 w-40 bg-cover rounded-xl text-black pt-9 pb-4 px-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]"
              >
                {" "}
                <h3 className="leading-tight text-xl font-bold mb-5">
                  {elem.title}
                </h3>
                <p className="leading-tight font-medium text-gray-600">
                  {elem.details}
                </p>

                {/* <button
                  onClick={()=>{
                    editTask(idx)
                  }}
                  className=" flex flex-row  bg-red-400 active:bg-red-200 rounded mt-4"
                >
                  Edit
                </button> */}
                
                <button
                  onClick={()=>{
                    deleteTask(idx)
                  }}
                  className="w-full bg-red-400 active:bg-red-200 rounded mt-4"
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
