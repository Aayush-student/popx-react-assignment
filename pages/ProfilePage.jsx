

function ProfilePage() {
  const storedUser = JSON.parse(localStorage.getItem("popxUser"));

  const user = {
    fullName: storedUser?.fullName || "Marry Doe",
    email: storedUser?.email || "MarryDoe@gmail.com",
  };

  return (
    <main className="min-h-[812px] bg-[#f7f8f9]">
      <header className="bg-white px-6 py-5 shadow-sm">
        <h1 className="text-[18px] font-medium text-[#1D2226]">
          Account Settings
        </h1>
      </header>

      <section className="px-6 py-6 border-b border-dashed border-gray-300">
        <article className="flex items-center gap-4 mb-6">
          <figure className="relative">
            <img
              src="https://i.pravatar.cc/100?img=5"
              alt="Profile"
              className="w-[76px] h-[76px] rounded-full object-cover"
            />

            <span className="absolute bottom-0 right-0 bg-[#6C25FF] w-6 h-6 rounded-full flex items-center justify-center text-white text-xs">
              📷
            </span>
          </figure>

          <div>
            <h2 className="font-semibold text-[#1D2226] text-[16px]">
              {user.fullName}
            </h2>
            <p className="text-[14px] text-[#1D2226]">{user.email}</p>
          </div>
        </article>

        <p className="text-[14px] leading-6 text-[#1D2226]">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat,
          Sed Diam
        </p>
      </section>
    </main>
  );
}

export default ProfilePage;