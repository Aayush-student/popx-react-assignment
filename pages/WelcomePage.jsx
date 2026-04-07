import { useNavigate } from "react-router-dom";

function WelcomePage() {
  const navigate = useNavigate();

  return (
    <main className="min-h-[812px] bg-[#f7f8f9] px-6 pb-10 flex flex-col justify-end">
      <section>
        <header className="mb-8">
          <h1 className="text-[28px] font-bold text-[#1D2226] mb-2">
            Welcome to PopX
          </h1>

          <p className="text-[#6b7280] text-[18px] leading-6 max-w-[240px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>
        </header>

        <nav className="flex flex-col gap-3" aria-label="Authentication actions">
          <button onClick={() => navigate("/signup")} className="primary-btn">
            Create Account
          </button>

          <button onClick={() => navigate("/login")} className="secondary-btn">
            Already Registered? Login
          </button>
        </nav>
      </section>
    </main>
  );
}

export default WelcomePage;