import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const API_URL = "http://localhost:5000";

const Certificates = () => {
  const [certs, setCerts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingCert, setEditingCert] = useState(null);
  const [form, setForm] = useState({
    title: "",
    year: "",
    desc: "",
    image: null,
    preview: null,
  });

  // Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("certificates");
    if (stored) setCerts(JSON.parse(stored));
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("certificates", JSON.stringify(certs));
  }, [certs]);

  // Handle input change
  const handleChange = async (e) => {
    const { name, value, files } = e.target;
    if (files && files[0]) {
      const file = files[0];
      setForm({ ...form, image: file, preview: URL.createObjectURL(file) });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  // Upload file to server
  const uploadImage = async (file) => {
    const formData = new FormData();
    formData.append("image", file);

    const res = await fetch(`${API_URL}/upload`, {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    return `${API_URL}${data.url}`;
  };

  // Add or Edit Certificate
  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title || !form.desc) return alert("Please fill all required fields.");

    let imageUrl = form.preview;
    if (form.image) {
      imageUrl = await uploadImage(form.image);
    }

    if (editingCert) {
      const updated = certs.map((c) =>
        c.id === editingCert.id
          ? {
              ...c,
              title: form.title,
              year: form.year || new Date().getFullYear().toString(),
              desc: form.desc,
              image: imageUrl || c.image,
            }
          : c
      );
      setCerts(updated);
    } else {
      const newCert = {
        id: Date.now(),
        title: form.title,
        year: form.year || new Date().getFullYear().toString(),
        desc: form.desc,
        image: imageUrl,
      };
      setCerts([...certs, newCert]);
    }

    resetForm();
    setShowModal(false);
  };

  const resetForm = () => {
    setForm({ title: "", year: "", desc: "", image: null, preview: null });
    setEditingCert(null);
  };

  const handleEdit = (cert) => {
    setEditingCert(cert);
    setForm({
      title: cert.title,
      year: cert.year,
      desc: cert.desc,
      image: null,
      preview: cert.image,
    });
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this certificate?")) {
      setCerts(certs.filter((c) => c.id !== id));
    }
  };

  return (
    <div className="py-20 px-6 max-w-7xl mx-auto text-center">
      <motion.h2
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold mb-10 text-cyan-400"
      >
        Certificates
      </motion.h2>

      <div className="flex justify-center mb-8">
        <button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="bg-cyan-500 hover:bg-cyan-600 px-5 py-2 rounded-lg font-semibold shadow-md transition"
        >
          + Add Certificate
        </button>
      </div>

      {/* Certificates grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {certs.map((cert) => (
          <motion.div
            key={cert.id}
            whileHover={{ scale: 1.03 }}
            className="bg-gray-800 rounded-2xl overflow-hidden shadow-md hover:shadow-cyan-500/20 transition relative"
          >
            <div className="relative">
              <img src={cert.image} alt={cert.title} className="w-full h-48 object-cover" />
              <span className="absolute top-3 right-3 bg-cyan-500 text-white text-sm px-3 py-1 rounded-lg">
                {cert.year}
              </span>
            </div>
            <div className="p-5 text-left">
              <h3 className="text-xl font-semibold text-cyan-400 mb-2">
                {cert.title}
              </h3>
              <p className="text-gray-300 text-sm mb-4">{cert.desc}</p>

              <div className="flex gap-3">
                <button
                  onClick={() => handleEdit(cert)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg text-sm transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(cert.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm transition"
                >
                  Remove
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-gray-900 p-6 rounded-2xl shadow-lg max-w-md w-full text-left"
            >
              <h3 className="text-2xl font-semibold mb-4 text-cyan-400">
                {editingCert ? "Edit Certificate" : "Add New Certificate"}
              </h3>

              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block mb-1 text-gray-300">Title</label>
                  <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    required
                    className="w-full p-2 rounded bg-gray-800 text-white focus:ring-2 focus:ring-cyan-400 outline-none"
                  />
                </div>

                <div>
                  <label className="block mb-1 text-gray-300">Year</label>
                  <input
                    type="text"
                    name="year"
                    value={form.year}
                    onChange={handleChange}
                    className="w-full p-2 rounded bg-gray-800 text-white focus:ring-2 focus:ring-cyan-400 outline-none"
                    placeholder="e.g. 2025"
                  />
                </div>

                <div>
                  <label className="block mb-1 text-gray-300">Description</label>
                  <textarea
                    name="desc"
                    value={form.desc}
                    onChange={handleChange}
                    required
                    rows="3"
                    className="w-full p-2 rounded bg-gray-800 text-white focus:ring-2 focus:ring-cyan-400 outline-none resize-none"
                    placeholder="Brief details..."
                  />
                </div>

                <div>
                  <label className="block mb-1 text-gray-300">Upload Image</label>
                  <input
                    type="file"
                    name="image"
                    accept="image/*"
                    onChange={handleChange}
                    className="block w-full text-gray-300 bg-gray-800 rounded p-2 cursor-pointer"
                  />

                  {form.preview && (
                    <div className="mt-3">
                      <img
                        src={form.preview}
                        alt="Preview"
                        className="w-full h-40 object-cover rounded-lg border border-gray-700"
                      />
                    </div>
                  )}
                </div>

                <div className="flex justify-end gap-3 mt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowModal(false);
                      resetForm();
                    }}
                    className="border border-gray-500 text-gray-300 px-4 py-2 rounded-lg hover:bg-gray-700 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg transition"
                  >
                    {editingCert ? "Save Changes" : "Add"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Certificates;
