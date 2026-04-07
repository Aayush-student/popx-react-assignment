import { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const isFormValid = formData.email && formData.password;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/profile");
  };

  return (
    <main className="px-6 pt-10 bg-[#f7f8f9] min-h-[812px]">
      <header className="mb-8">
        <h1 className="text-[28px] font-bold leading-9 mb-3 text-[#1D2226]">
          Signin to your <br /> PopX account
        </h1>

        <p className="text-[#6b7280] text-[18px] leading-6 max-w-[250px]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
      </header>

      <form onSubmit={handleSubmit}>
        <section className="flex flex-col gap-6">
          <fieldset className="relative">
            <label htmlFor="email" className="floating-label">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter email address"
              className="input-field"
              value={formData.email}
              onChange={handleChange}
            />
          </fieldset>

          <fieldset className="relative">
            <label htmlFor="password" className="floating-label">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter password"
              className="input-field"
              value={formData.password}
              onChange={handleChange}
            />
          </fieldset>

          <button type="submit" className={isFormValid ? "primary-btn" : "disabled-btn"}>
            Login
          </button>
        </section>
      </form>
    </main>
  );
}

export default LoginPage;