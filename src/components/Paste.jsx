import React from 'react'
import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeFromPastes } from '../redux/pasteSlice'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'
import { generateShareableLink } from '../utils/linkGenerator'

const Paste = () => {
  const pastes = useSelector((state) => state.pastes.pastes);
  const [searchTerm, setSearchTerm] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const filteredPastes = pastes.filter(paste => paste.title.toLowerCase().includes(searchTerm.toLowerCase()));

  function handleDelete(pasteId) {
    dispatch(removeFromPastes({_id: pasteId}));
    toast.success('Paste Deleted successfully!');
  }

  return (
    <div>
      <input
      
        type="text"
        placeholder="Search pastes by title..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="border-3 border-gray-300 rounded-md p-3 w-full mb-6 gap-5 mt-4"
      >
      </input>

      <div className='flex flex-col gap-4 mt-5'>
        {
          filteredPastes.map((paste) => (
            <div key={paste._id} className='border-3 border-gray-300 rounded-md p-3 w-full mb-4 gap-4'>
              <h2 className='text-xl font-bold mb-2'>{paste.title}</h2>
              <p className='text-gray-600'>{paste.value}</p>

              <div className='flex gap-4 mt-4'>
              
                <button 
                className='bg-green-500 text-white px-4 py-2 rounded-2xl cursor-pointer'
                >
                  <Link to={`/?pasteId=${paste._id}`}>
                  Edit
                  </Link>
                </button>


                <button 
                className='bg-red-500 text-white px-4 py-2 rounded-2xl cursor-pointer'
                onClick={()=> handleDelete(paste?._id)}
                >
                  Delete
                </button>

                <button 
                className='bg-blue-500 text-white px-4 py-2 rounded-2xl cursor-pointer'>
                  <Link to={`/pastes/${paste._id}`}>
                    View
                  </Link>
                </button>

                <button 
                className='bg-gray-500 text-white px-4 py-2 rounded-2xl cursor-pointer'
                onClick={() => {
                  navigator.clipboard.writeText(paste.value);
                  toast.success('Copied to clipboard!');
                }}
                >
                  Copy
                </button>

                <button 
                className='bg-purple-500 text-white px-4 py-2 rounded-2xl cursor-pointer'
                onClick={() => {
                  const shareableLink = generateShareableLink(paste._id)
                  navigator.clipboard.writeText(shareableLink)
                    .then(() => {
                      toast.success('Share link copied to clipboard!')
                    })
                    .catch(() => {
                      toast.error('Unable to copy share link.')
                    })
                }}
                >
                  Share
                </button>
              </div>  

              <div>
                {paste.createdAt && (
                  <p className='text-sm text-gray-500 mt-2'>Created At: {new Date(paste.createdAt).toLocaleString()}</p>
                )}
              </div>
            </div>
          ))
        }

      </div>
    </div>
  )
}

export default Paste