import { useState } from "react";

const Form = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    gender: "",
    fruit: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  // Handling input changes
  const handleInput = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Validation rules
  const validate = () => {
    let tempErrors = {};

    if (!formData.name.trim()) tempErrors.name = "Name is required!";
    if (!formData.email.trim()) tempErrors.email = "Email is required!";
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email))
      tempErrors.email = "Email is invalid!";
    if (!formData.password.trim())
      tempErrors.password = "Password is required!";
    if (formData.password.length < 6)
      tempErrors.password = "Password must be at least 6 characters!";
    if (formData.password !== formData.confirmPassword)
      tempErrors.confirmPassword = "Passwords do not match!";
    if (!formData.gender) tempErrors.gender = "Select your gender!";
    if (!formData.fruit) tempErrors.fruit = "Select a fruit!";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Form Submitted Successfully!");
      console.log("FORM DATA:", formData);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Registration Form</h2>

      <form style={styles.form} onSubmit={handleSubmit}>
        {/* NAME */}
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleInput}
          style={styles.input}
        />
        {errors.name && <p style={styles.error}>{errors.name}</p>}

        {/* EMAIL */}
        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleInput}
          style={styles.input}
        />
        {errors.email && <p style={styles.error}>{errors.email}</p>}

        {/* PASSWORD */}
        <div style={styles.passwordWrapper}>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleInput}
            style={styles.input}
          />
          <span
            style={styles.toggle}
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "🙈" : "👁️"}
          </span>
        </div>
        {errors.password && <p style={styles.error}>{errors.password}</p>}

        {/* CONFIRM PASSWORD */}
        <input
          type={showPassword ? "text" : "password"}
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleInput}
          style={styles.input}
        />
        {errors.confirmPassword && (
          <p style={styles.error}>{errors.confirmPassword}</p>
        )}

        {/* GENDER */}
        <div style={styles.radioWrapper}>
          <label>
            <input
              type="radio"
              name="gender"
              value="Male"
              onChange={handleInput}
            />
            Male
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              onChange={handleInput}
            />
            Female
          </label>
        </div>
        {errors.gender && <p style={styles.error}>{errors.gender}</p>}

        {/* SELECT FRUIT */}
        <select
          name="fruit"
          value={formData.fruit}
          onChange={handleInput}
          style={styles.input}
        >
          <option value="">Select a fruit</option>
          <option value="Apple">Apple</option>
          <option value="Mango">Mango</option>
          <option value="Banana">Banana</option>
        </select>
        {errors.fruit && <p style={styles.error}>{errors.fruit}</p>}

        {/* SUBMIT */}
        <button type="submit" style={styles.button}>
          Submit
        </button>
      </form>
    </div>
  );
};

// Inline styling to keep it simple
const styles = {
  container: { width: "350px", margin: "30px auto", textAlign: "center" },
  form: { display: "flex", flexDirection: "column", gap: "10px" },
  input: { padding: "10px", borderRadius: "5px", border: "1px solid #ccc" },
  button: {
    padding: "10px",
    background: "black",
    color: "white",
    cursor: "pointer",
    borderRadius: "5px",
  },
  error: { color: "red", fontSize: "12px", margin: "-5px 0 5px 0" },
  radioWrapper: { display: "flex", justifyContent: "space-around" },
  passwordWrapper: { position: "relative" },
  toggle: {
    position: "absolute",
    right: "10px",
    top: "50%",
    transform: "translateY(-50%)",
    cursor: "pointer",
  },
};

export default Form;
