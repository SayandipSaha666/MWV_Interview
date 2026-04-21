import React from "react";

function AddNewTask({
  showDialog,
  onOpenChange,
  handleSubmit,
  formData,
  setFormData,
  btnText,
  title,
}) {
  if (!showDialog) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        {/* Header */}
        <div style={styles.header}>
          <h2>{title}</h2>
          <button onClick={() => onOpenChange(false)} style={styles.closeBtn}>
            ✖
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          {/* Title */}
          <div style={styles.field}>
            <label>Title</label>
            <input
              type="text"
              name="title"
              value={formData.title || ""}
              onChange={handleChange}
              required
            />
          </div>

          {/* Description */}
          <div style={styles.field}>
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description || ""}
              onChange={handleChange}
            />
          </div>

          {/* Status */}
          <div style={styles.field}>
            <label>Status</label>
            <select
              name="status"
              value={formData.status || "pending"}
              onChange={handleChange}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          {/* Submit */}
          <button type="submit" style={styles.submitBtn}>
            {btnText}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddNewTask;