import React, { useEffect, useState } from "react";
import Enquiry_list from "./Enquiry_list";
import Swal from "sweetalert2/dist/sweetalert2.js";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";

const Enquiry = () => {
  // let formData = {
  //   name: e.target.name.value,
  //   email: e.target.email.value,
  //   password:e.target.password.value
  // }


  let [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    _id: "",
  });

  const [enquiryList, setEnquiryList] = useState([]);

  let saveEnqiury = (e) => {
    e.preventDefault();

    if (formData._id) {
      axios
        .put(
          `http://localhost:8020/api/web/enquiry/update/${formData._id}`,formData)
        .then(() => {
          toast.success("DATA UPDATED SUCCESSFULLY:) ");
          setFormData({
            name: "",
            email: "",
            password: "",
            _id: "",
          });
          getAllEnquiry();
        });
    
      
    } else {

      if (!formData.name.trim() || !formData.email.trim() || !formData.password.trim()) {
        toast.error("All Fields Are Required")
        return;
      }

      axios
        .post(`http://localhost:8020/api/web/enquiry/insert`, formData)
        .then(() => {
        toast.success("DATA SAVED SUCCESSFULLY:) ");
          setFormData({
            name: "",
            email: "",
            password: "",
            _id:"",
          });
        });
      getAllEnquiry();
    }
  }

   

  let getAllEnquiry = () => {
    axios
      .get(`http://localhost:8020/api/web/enquiry/view`)
      .then((res) => {
        return res.data;
      })
      .then((finalData) => {
        if (finalData.status) {
          setEnquiryList(finalData.enquiryList);
        }
      });
  };

  useEffect(() => {
    getAllEnquiry();
  }, []);

  let getData = (e) => {
    let inputName = e.target.name;
    let inputValue = e.target.value;
    let oldData = { ...formData };

    oldData[inputName] = inputValue;
    setFormData(oldData);
  };

  return (
    <div className="p-4 ">
      <ToastContainer />
      <h2 className="font-bold text-4xl text-center p-4">USER ENQUIRY</h2>
      <div className="grid grid-cols-[30%_auto] gap-6">
        <div className="bg-gray-200 p-4  ">
          <h2 className="text-xl font-bold">React Form Example</h2>
          <form action="" onSubmit={saveEnqiury}>
            <div className="py-4">
              <input
                type="text"
                value={formData.name}
                name="name"
                onChange={getData}
                placeholder="Enter name"
                className="border p-2 w-full rounded"
              />
            </div>

            <div className="py-4">
              <input
                type="email"
                value={formData.email}
                name="email"
                onChange={getData}
                placeholder="Enter email"
                className="border p-2 w-full rounded"
              />
            </div>

             <div className="py-4">
              <input
                type="text"
                value={formData.phone}
                name="phone"
                onChange={getData}
                placeholder="Enter Phone No."
                className="border p-2 w-full rounded"
              />
            </div>

            <div className="py-4">
              <input
                type="password"
                value={formData.password}
                name="password"
                onChange={getData}
                placeholder="Enter password"
                className="border p-2 w-full rounded"
              />
            </div>

             <div className="py-4">
              <textarea 
                type="text"
                value={formData.message}
                name="message"
                onChange={getData}
                placeholder="Enter Your Message "
                className="border p-2 w-full rounded"
              />
            </div>

            <button
              type="submit"
              className="bg-blue-500 w-full text-white py-2 px-4 rounded"
            >
             {formData._id ? 'Update' : 'Save'}
            </button>
          </form>
        </div>
        <Enquiry_list
          data={enquiryList}
          getAllEnquiry={getAllEnquiry}
          Swal={Swal}
          setFormData={setFormData}
        />
      </div>
    </div>
  );
};

export default Enquiry;
