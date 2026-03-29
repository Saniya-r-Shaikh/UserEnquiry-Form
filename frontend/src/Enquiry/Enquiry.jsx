import React, { useEffect, useState } from "react";
import Enquiry_list from "./Enquiry_list";
import { Button, Checkbox, Label, TextInput, Textarea  } from "flowbite-react";
import Swal from "sweetalert2/dist/sweetalert2.js";
import { HiMail } from "react-icons/hi";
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
    phone: "",
    message: "",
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
            phone: "",
            message: "",
            _id: "",
          });
          getAllEnquiry();
        });
    
      
    } else {

      if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() ||
  !formData.message.trim()
) {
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
            phone: "",
            message: "",
            _id:"",
          });
          getAllEnquiry();
        });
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
        <div className="bg-gray-200 p-4">
          <h2 className="text-2xl font-bold text-center">User Form</h2>
          <form action="" onSubmit={saveEnqiury} className="flex max-w-md flex-col gap-4">
            <div className="py-4 text-black">
                <Label htmlFor="name" className="!text-gray-800 !font-bold text-lg ">Name</Label>              
              <TextInput
                type="text"
                value={formData.name}
                name="name"
                id="name"
                onChange={getData}
                placeholder="Enter name"
              />
            </div>

            <div className=" max-w-md">
        <Label htmlFor="email" className="!text-gray-800 !font-bold text-lg ">Your email</Label>
              <TextInput 
                type="email"
                value={formData.email}
                name="email"
                onChange={getData}
                icon={HiMail}
                placeholder="Enter email"
              />
            </div>

             <div className="py-4">
              <Label htmlFor="phone" className="!text-gray-800 !font-bold text-lg ">Phone Number</Label>
              <TextInput 
                type="text"
                value={formData.phone}
                name="phone"
                onChange={getData}
                placeholder="Enter Phone No."
                className=" w-full rounded"
              />
            </div>

             <div className="py-4">
              <Label htmlFor="message" className="!text-gray-800 !font-bold text-lg ">Message</Label>
              <Textarea 
                id="large" 
                type="Textarea"
                value={formData.message}
                name="message"
                onChange={getData}
                placeholder="Leave A Message "
              />
            </div>

            <Button
              type="submit"
              className="bg-blue-500 w-full text-white py-2 px-4 rounded"
            >
             {formData._id ? 'Update' : 'Save'}
            </Button>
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
