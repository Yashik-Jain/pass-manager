import { useRef, useState, useEffect } from "react";
import React from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { v4 as uuidv4 } from "uuid";

const Manager = () => {
  const [form, setform] = useState({ site: "", password: "", username: "" });
  const [passwordArray, setpasswordArray] = useState([]);
  const passwordRef = useRef();
  const ref = useRef();
  const ownerInfo = { name: "Yashik Jain", email: "yashikjain.160805@gmail.com" };

  useEffect(() => {
    let passwords = localStorage.getItem("passwords");
    if (passwords) {
      setpasswordArray(JSON.parse(passwords));
    }
  }, []);

  const showpassword = () => {
    if (passwordRef.current.type === "password") {
      passwordRef.current.type = "text";
      ref.current.innerHTML = "Hide";
    } else {
      passwordRef.current.type = "password";
      ref.current.innerHTML = "Show";
    }
  };

  const handlechange = (e) => {
    // console.log(...form)
    setform({ ...form, [e.target.name]: e.target.value });
  };

  const save = () => {
    if (!form.site.trim() || !form.username.trim() || !form.password.trim()) {
      toast.error("Please fill in all fields before saving.");
      return;
    }

    console.log(form);
    console.log([...passwordArray]);
    const newEntry = { ...form, id: uuidv4() };
    const updatedList = [...passwordArray, newEntry];
    setpasswordArray(updatedList);
    localStorage.setItem("passwords", JSON.stringify(updatedList));
    setform({ site: "", username: "", password: "" });
  };

  const deletePassword = (id) => {
    console.log("Delete", id);
    let c = confirm("Delete ? ");

    if (c) {
      setpasswordArray(passwordArray.filter((item) => item.id !== id));
      // setpasswordArray([...passwordArray, {form,id: uuidv4()}]);
      localStorage.setItem(
        "passwords",
        JSON.stringify(passwordArray.filter((item) => item.id !== id))
      );
    }
    // console.log([...passwordArray, form]);
  };

  const editpassword = (id) => {
    console.log("edit", id);
    setform(passwordArray.filter((item) => item.id === id)[0]);
    setpasswordArray(passwordArray.filter((item) => item.id !== id));
  };

  const copyText = (text) => {
    navigator.clipboard.writeText(text);
    toast("🦄 Copied to Clipboard", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition="Bounce"
      />
      {/* Same as */}
      <ToastContainer />
      <div className="absolute top-0 z-[-2] h-screen w-screen bg-[#000000] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px]">
        <div className="container mx-auto px-4 py-8">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/10 backdrop-blur-xl">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="font-sans text-4xl font-extrabold text-white">
                  Password Manager
                </h1>
                <p className="mt-2 max-w-2xl text-sm text-slate-300">
                  Securely store and manage your logins with a clean and modern interface.
                </p>
              </div>
              <a
                href="https://digitalheroesco.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-emerald-300"
              >
                Visit Digital Heroes Co
              </a>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 text-white shadow-lg shadow-black/10">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                  Owner
                </p>
                <p className="mt-3 text-xl font-semibold text-white">
                  {ownerInfo.name}
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  {ownerInfo.email}
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 text-white shadow-lg shadow-black/10 md:col-span-2">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                  Quick Tips
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Add a password entry, then use the actions to copy, edit, or delete it. Your saved passwords are stored locally in this browser.
                </p>
              </div>
            </div>

            <div className="mt-8 text-white flex flex-col gap-4 p-6 rounded-3xl border border-white/10 bg-slate-950/80 shadow-lg shadow-black/10">
              <div className="grid gap-4 md:grid-cols-3">
                <input
                  onChange={handlechange}
                  value={form.site}
                  placeholder="Enter Website URL"
                  className="rounded-3xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-emerald-400"
                  type="text"
                  name="site"
                  id="site"
                />
                <input
                  id="username"
                  onChange={handlechange}
                  value={form.username}
                  placeholder="Enter Username"
                  className="rounded-3xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-emerald-400"
                  type="text"
                  name="username"
                />
                <div className="relative">
                  <input
                    id="password"
                    ref={passwordRef}
                    value={form.password}
                    onChange={handlechange}
                    placeholder="Enter Password"
                    className="rounded-3xl border border-slate-700 bg-slate-900/80 px-4 py-3 pr-20 text-white outline-none transition focus:border-emerald-400"
                    type="password"
                    name="password"
                  />
                  <button
                    type="button"
                    onClick={showpassword}
                    className="absolute right-3 top-3 rounded-full bg-emerald-400 px-3 py-1 text-sm font-semibold text-slate-900 transition hover:bg-emerald-300"
                  >
                    Show
                  </button>
                </div>
              </div>
              <button
                onClick={save}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-emerald-300"
              >
                Save Password
              </button>
            </div>

            <div className="passwords mt-10">
              <h2 className="text-white">Your Passwords</h2>
              {passwordArray.length === 0 && (
                <div className="text-white">No passwords to show</div>
              )}
              {passwordArray.length !== 0 && (
                <table className="table-auto w-full text-white">
                  <thead className="bg-slate-900 text-slate-300">
                    <tr>
                      <th className="border-b border-slate-700 p-3 text-left text-sm uppercase tracking-[0.2em] text-slate-500">Site</th>
                      <th className="border-b border-slate-700 p-3 text-left text-sm uppercase tracking-[0.2em] text-slate-500">Username</th>
                      <th className="border-b border-slate-700 p-3 text-left text-sm uppercase tracking-[0.2em] text-slate-500">Password</th>
                      <th className="border-b border-slate-700 p-3 text-left text-sm uppercase tracking-[0.2em] text-slate-500">Owner Info</th>
                      <th className="border-b border-slate-700 p-3 text-left text-sm uppercase tracking-[0.2em] text-slate-500">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {passwordArray.map((item, index) => (
                      <tr key={index} className="hover:bg-slate-900/50">
                        <td className="border-b border-slate-700 p-3">
                          <div className="flex flex-wrap items-center gap-2 text-slate-200">
                            <a href={item.site} target="_blank" rel="noreferrer" className="hover:text-emerald-300">
                              {item.site}
                            </a>
                            <button
                              onClick={() => copyText(item.site)}
                              className="rounded-full bg-slate-800 px-2 py-1 text-xs font-semibold text-slate-200 hover:bg-slate-700"
                            >
                              Copy
                            </button>
                          </div>
                        </td>
                        <td className="border-b border-slate-700 p-3">
                          <div className="flex flex-wrap items-center gap-2 text-slate-200">
                            <span>{item.username}</span>
                            <button
                              onClick={() => copyText(item.username)}
                              className="rounded-full bg-slate-800 px-2 py-1 text-xs font-semibold text-slate-200 hover:bg-slate-700"
                            >
                              Copy
                            </button>
                          </div>
                        </td>
                        <td className="border-b border-slate-700 p-3">
                          <div className="flex flex-wrap items-center gap-2 text-slate-200">
                            <span>{item.password}</span>
                            <button
                              onClick={() => copyText(item.password)}
                              className="rounded-full bg-slate-800 px-2 py-1 text-xs font-semibold text-slate-200 hover:bg-slate-700"
                            >
                              Copy
                            </button>
                          </div>
                        </td>
                        <td className="border-b border-slate-700 p-3">
                          <div className="text-slate-200">
                            <div className="font-semibold text-white">{ownerInfo.name}</div>
                            <div className="text-slate-400">{ownerInfo.email}</div>
                          </div>
                        </td>
                        <td className="border-b border-slate-700 p-3">
                          <div className="flex flex-col gap-2">
                            <button
                              onClick={() => editpassword(item.id)}
                              className="rounded-full bg-emerald-400 px-3 py-1 text-sm font-semibold text-slate-900 hover:bg-emerald-300"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => deletePassword(item.id)}
                              className="rounded-full bg-red-500 px-3 py-1 text-sm font-semibold text-white hover:bg-red-400"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Manager;
