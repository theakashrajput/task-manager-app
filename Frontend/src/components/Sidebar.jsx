const Sidebar = () => {
  return (
    // FIX: w-72 (fixed width) is more stable than w-1/5
    // FIX: h-full and overflow-y-auto make the entire sidebar scroll
    <div className="w-72 shrink-0 custom-shadow p-5 bg-gray-800 text-white h-full overflow-y-auto scrollbar-subtle">
      <button className="bg-gray-900 px-4 py-5 rounded-md leading-none tracking-wide font-semibold cursor-pointer active:scale-95 hover:bg-gray-950 transform ease-in duration-200">
        + Add new task
      </button>
      <div className="boards">
        <h2 className="mt-10 mb-5 text-lg font-semibold">Boards</h2>
        {/* FIX: Removed max-h-64 so parent div controls scrolling */}
        <div className="flex flex-col gap-3 pr-2 mb-5">
          <div className="px-3 py-2 bg-gray-700 rounded-md cursor-pointer hover:bg-gray-600 active:scale-95 transform ease-in duration-200">
            <span className="font-medium">Platform Launch</span>
          </div>
          <div className="px-3 py-2 bg-gray-700 rounded-md cursor-pointer hover:bg-gray-600 active:scale-95 transform ease-in duration-200">
            <span className="font-medium">Marketing Plan</span>
          </div>
          <div className="px-3 py-2 bg-gray-700 rounded-md cursor-pointer hover:bg-gray-600 active:scale-95 transform ease-in duration-200">
            <span className="font-medium">Roadmap</span>
          </div>
        </div>
        <button
          className="w-full text-gray-800 text-left px-3 py-2 bg-gray-200 rounded-md cursor-pointer hover:bg-gray-300 active:scale-95 transform ease-in duration-200
        "
        >
          + Add new board
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
