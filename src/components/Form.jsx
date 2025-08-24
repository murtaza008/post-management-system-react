import React, { useEffect } from "react";
import { useState } from "react";
import { createPost, updatePost } from "../api/fetchApi";

const Form = ({ data, setData, editDataApi, setEditDataApi }) => {
  const [addData, setAddData] = useState({
    title: "",
    body: "",
  });

  useEffect(() => {
    editDataApi &&
      setAddData({
        title: editDataApi.title || "",
        body: editDataApi.body || "",
      });
  }, [editDataApi]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAddData({ ...addData, [name]: value });
  };

  const addPostData = async () => {
    const res = await createPost(addData);
    if (res.status === 201) {
      const newPost = res.data;
      setData([...data, newPost]);
      setAddData({ title: "", body: "" });
    }
  };

  const editPostData = async () => {
    const res = await updatePost(editDataApi.id, addData);
    if (res.status === 200)
      setData(data.map((post) => (post.id === res.data.id ? res.data : post)));
    setAddData({ title: "", body: "" });
    setEditDataApi({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const action = e.nativeEvent.submitter.value;
    if (action === "Add") {
      addPostData();
    } else if (action === "Edit") {
      editPostData();
    }
  };

  const handleCancel = () => {
    setAddData({ title: "", body: "" });
    setEditDataApi({});
  };

  let isEdit = Object.keys(editDataApi).length > 0;

  return (
    <div className="card mb-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">
          {isEdit ? "Edit Post" : "Create New Post"}
        </h2>
        {isEdit && (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
            Editing Mode
          </span>
        )}
      </div>

      <form onSubmit={(e) => handleSubmit(e)} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
            Title
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={addData.title}
            onChange={handleInputChange}
            className="input-field"
            placeholder="Enter post title..."
            required
          />
        </div>

        <div>
          <label htmlFor="body" className="block text-sm font-medium text-gray-700 mb-2">
            Content
          </label>
          <textarea
            id="body"
            name="body"
            value={addData.body}
            onChange={handleInputChange}
            rows="4"
            className="input-field resize-none"
            placeholder="Enter post content..."
            required
          />
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            value={isEdit ? "Edit" : "Add"}
            className="btn-primary flex-1"
          >
            {isEdit ? "Update Post" : "Create Post"}
          </button>

          {isEdit && (
            <button
              type="button"
              onClick={handleCancel}
              className="btn-secondary"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default Form;
