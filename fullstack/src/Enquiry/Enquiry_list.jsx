import axios from 'axios';
import React from 'react';
import Swal from 'sweetalert2';
import {  ToastContainer, } from 'react-toastify';

const Enquiry_list = ({ data, getAllEnquiry ,Swal , setFormData }) => {
  let deleteRow = (delid) => {
    
    Swal.fire({
      title: "Do you want to DELETE the data?",
      showCancelButton: true,
      confirmButtonText: "Delete",
      denyButtonText: `Don't save`,
    }).then((result) => {
     
      if (result.isConfirmed) {
         axios
           .delete(`http://localhost:8020/api/web/enquiry/delete/${delid}`)
           .then(() => {
             getAllEnquiry();
           });
        Swal.fire("Deleted!", "", "success");
      } else  {
        Swal.fire("Not deleted", "", "info");
      }
    });
   
  };

  let editRow = (editid) => {
    axios.get(`http://localhost:8020/api/web/enquiry/singleRow/${editid}`)
      .then((res)=>{
      data = res.data;
      setFormData(data.enquiry);
    })
  };
  return (
    <div className="bg-gray-200 px-4 ">
      <h2 className="text-2xl text-center py-4"> Form Table</h2>
      <div className=" overflow-hidden rounded-xl border border-gray-50 shadow-md">
        <table className="table-auto w-full bg-gray-50  text-left">
          <thead className="">
            <tr className="bg-gray-100">
              <th className="px-4 py-2">ID</th>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Email</th>
              <th className="px-4 py-2">Password</th>
              <th className="px-4 py-2">Edit</th>
              <th className="px-4 py-2">Delete</th>
            </tr>
          </thead>
          <tbody>
            {data.length >= 1 ? (
              data.map((item, index) => {
                return (
                  <tr
                    key={index}
                    className="bg-gray-100 border border-amber-100"
                  >
                    <td className="p-4">{index + 1} </td>
                    <td> {item.name} </td>
                    <td>{item.email} </td>
                    <td>{item.password} </td>
                    <td>
                      <button onClick={()=>{editRow(item._id)}} className="bg-blue-600 text-amber-50 px-4 py-2 rounded-md ">
                        {" "}
                        Edit
                      </button>
                    </td>
                    <td>
                      <button
                        onClick={() => {
                          deleteRow(item._id);
                        }}
                        className="bg-red-600 text-amber-50 px-4 py-2 rounded-md "
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr className="bg-gray-100 ">
                <td className="text-center p-5" colSpan={6}>No Data Found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Enquiry_list