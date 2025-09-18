import React,{useState} from 'react'
import axios from 'axios'

const ContactForm = () => {

  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((e) => ({ ...e, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try{
        const res = axios.post('http://localhost:3000/create' , form)
        console.log("Data Submitted Successfully" , res)
    }
    catch(err){
        console.log(err)
    }
  };

  return (
    <div className=" flex items-center justify-center bg-gray-100 p-6">
      <div className="w-full max-w-md bg-white  shadow-lg p-6">
        <h2 className="text-2xl font-semibold mb-4 text-slate-800">Contact Form</h2>

        <form onSubmit={handleSubmit}>
          <label className="block mb-2">
            <span className="text-sm text-slate-700">Full name</span>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border p-2 border-slate-300"
              placeholder="Enter Your name"
            />
          </label>

          <label className="block mb-2">
            <span className="text-sm text-slate-700">Email</span>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border p-2 border-slate-300"
              placeholder="Enter Your gmail"
            />
          </label>

          <label className="block mb-4">
            <span className="text-sm text-slate-700">Phone</span>
            <input
              name="phone"
              type="phone"
              value={form.phone}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border p-2 border-slate-300"
              placeholder="Enter your Phone no.."
            />
          </label>

          <label className="block mb-4">
            <span className="text-sm text-slate-700">Message</span>
            <input
              name="message"
              type="message"
              value={form.message}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border p-2 border-slate-300"
              placeholder="Enter your Phone no.."
            />
          </label>

          <button
            type="submit"
            className="w-full py-2 rounded-lg bg-slate-800 text-white font-medium hover:opacity-95"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}


export default ContactForm