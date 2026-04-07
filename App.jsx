import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <div className="min-h-screen bg-[#f1f5f9] flex items-center justify-center px-4 py-6">
      <div className="w-full max-w-[375px] min-h-screen sm:min-h-[812px] bg-[#f7f8f9] shadow-xl overflow-hidden border border-gray-200 sm:rounded-none">
        <AppRoutes />
      </div>
    </div>
  );
}

export default App;