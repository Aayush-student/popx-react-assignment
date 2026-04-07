import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SignupPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "yes",
  });

  const isFormValid =
    formData.fullName &&
    formData.phone &&
    formData.email &&
    formData.password;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("popxUser", JSON.stringify(formData));
    navigate("/profile");
  };

  return (
    <main className="px-6 pt-10 min-h-[812px] bg-[#f7f8f9] flex flex-col">
      <header className="mb-8">
        <h1 className="text-[28px] font-bold leading-9 text-[#1D2226]">
          Create your <br /> PopX account
        </h1>
      </header>

      <form onSubmit={handleSubmit} className="flex flex-col flex-1 justify-between">
        <section className="space-y-5">
          <fieldset className="relative">
            <label htmlFor="fullName" className="floating-label">
              Full Name<span className="required">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="Marry Doe"
              className="input-field"
              value={formData.fullName}
              onChange={handleChange}
            />
          </fieldset>

          <fieldset className="relative">
            <label htmlFor="phone" className="floating-label">
              Phone number<span className="required">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="Marry Doe"
              className="input-field"
              value={formData.phone}
              onChange={handleChange}
            />
          </fieldset>

          <fieldset className="relative">
            <label htmlFor="email" className="floating-label">
              Email address<span className="required">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Marry Doe"
              className="input-field"
              value={formData.email}
              onChange={handleChange}
            />
          </fieldset>

          <fieldset className="relative">
            <label htmlFor="password" className="floating-label">
              Password<span className="required">*</span>
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Marry Doe"
              className="input-field"
              value={formData.password}
              onChange={handleChange}
            />
          </fieldset>

          <fieldset className="relative">
            <label htmlFor="company" className="floating-label">
              Company name
            </label>
            <input
              id="company"
              name="company"
              type="text"
              placeholder="Marry Doe"
              className="input-field"
              value={formData.company}
              onChange={handleChange}
            />
          </fieldset>

          <fieldset className="mt-2">
            <legend className="text-sm text-[#1D2226] mb-3">
              Are you an Agency?<span className="required">*</span>
            </legend>

            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 text-sm text-[#1D2226]">
                <input
                  type="radio"
                  name="agency"
                  value="yes"
                  checked={formData.agency === "yes"}
                  onChange={handleChange}
                  className="accent-[#6C25FF]"
                />
                Yes
              </label>

              <label className="flex items-center gap-2 text-sm text-[#1D2226]">
                <input
                  type="radio"
                  name="agency"
                  value="no"
                  checked={formData.agency === "no"}
                  onChange={handleChange}
                  className="accent-[#6C25FF]"
                />
                No
              </label>
            </div>
          </fieldset>
        </section>

        <footer className="pb-8 pt-6">
          <button type="submit" className={isFormValid ? "primary-btn" : "disabled-btn"}>
            Create Account
          </button>
        </footer>
      </form>
    </main>
  );
}

export default SignupPage;