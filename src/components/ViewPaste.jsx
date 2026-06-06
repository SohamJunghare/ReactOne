import React from 'react'
import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'

const ViewPaste = () => {

  const { id } = useParams()
  const allPastes = useSelector((state) => state.pastes.pastes)
  const paste = allPastes.find((p) => p._id === id)

  if (!paste) {
    return (
      <div className="p-4 text-gray-700">Paste not found.</div>
    )
  }

  return (
    <div className="p-4 flex flex-col gap-3 place-content-evenly">
      <input
        type="text"
        placeholder="Enter Title here"
        className="border-3 border-gray-300 rounded-md p-3 w-full mb-4 gap-4 bg-gray-100"
        value={paste.title || ''}
        disabled
      />

      {/* <button
        className="bg-blue-500 text-white px-4 py-2 rounded-2xl cursor-pointer"
        onClick={createPaste}
      >
        {pasteId ? "Update My Paste" : "Create My Paste"}
      </button> */}

      <div className="mt-4">
        <textarea
          placeholder="Enter your paste content here"
          className="border-3 border-gray-300 rounded-md p-3 w-full mb-4 gap-4 bg-gray-100"
          disabled
          rows={20}
          value={paste.value || ''}
        />
      </div>
    </div>
 
  )
}

export default ViewPaste