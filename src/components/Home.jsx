import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";
import { useSelector } from "react-redux";
import { useEffect } from "react";
const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");

  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.pastes.pastes);

   useEffect(() => {
        if(pasteId){
            const paste = allPastes.find(p=> p._id === pasteId);
            if(paste){
                setTitle(paste.title);
                setValue(paste.value);
            }
        }
    }, 
    [pasteId]);

  function createPaste() {
    const paste = {
      title: title,
      value: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };

   

    if (pasteId) {
      dispatch(updateToPastes(paste));
    } else {
      // Create new paste
      dispatch(addToPastes(paste));
    }

    //after creating/updating the paste, we will reset the search params and clear the input fields
    setSearchParams({});
    setTitle("");
    setValue("");
  }

  return (
    <div className="p-4 flex flex-col gap-3 place-content-evenly">
      <input
        type="text"
        placeholder="Enter Title here"
        className="border-3 border-gray-300 rounded-md p-3 w-full mb-4 gap-4"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button
        className="bg-blue-500 text-white px-4 py-2 rounded-2xl cursor-pointer"
        onClick={createPaste}
      >
        {pasteId ? "Update My Paste" : "Create My Paste"}
      </button>

      <div className="mt-4">
        <textarea
          placeholder="Enter your paste content here"
          className="border-3 border-gray-300 rounded-md p-3 w-full mb-4 gap-4"
          onChange={(e) => setValue(e.target.value)}
          rows={20}
          value={value}
        />
      </div>
    </div>
  );
};

export default Home;
