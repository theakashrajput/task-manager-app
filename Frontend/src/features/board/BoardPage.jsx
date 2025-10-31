import React from "react";

/**
 * NOTE: This component assumes you have a <style> block or CSS file
 * that defines the ".scrollbar-pretty" class (from your index.html file)
 * and the ".custom-shadow" class.
 */

const BoardPage = () => {
  return (
    // FIX 1: Removed 'h-full' and added 'overflow-y-auto'.
    // This lets the BoardPage container scroll if its content
    // (the columns) becomes too tall for the viewport.
    <div className="bg-gray-100 w-full p-5 flex flex-col overflow-y-auto">
      <h1 className="text-2xl font-bold leading-none shrink-0">
        Board Page
      </h1>

      {/* FIX 2: Removed 'flex-grow' and 'min-h-0'.
          Added 'items-start' to make columns auto-height.
      */}
      <div
        id="task-status-category"
        className="grid grid-cols-3 gap-4 mt-5 items-start"
      >
        {/* --- TO DO COLUMN --- */}
        <div className="bg-gray-200 rounded-xl flex flex-col">
          <div className="w-full border-b border-zinc-100 p-2 rounded-t-xl shrink-0">
            <h4 className="text-gray-700 font-semibold text-xl">To Do</h4>
          </div>

          {/* FIX 3: Removed 'flex-grow'.
              Added 'max-h-[70vh]' to set the scroll limit.
          */}
          <div className="p-2 flex flex-col gap-2 overflow-y-auto scrollbar-pretty max-h-[70vh]">
            <div className="bg-white custom-shadow text-gray-900 p-2 rounded-md cursor-pointer">
              Today task
            </div>
            <div className="bg-white custom-shadow text-gray-900 p-2 rounded-md cursor-pointer">
              Today task
            </div>
            <div className="bg-white custom-shadow text-gray-900 p-2 rounded-md cursor-pointer">
              Another task
            </div>
            <div className="bg-white custom-shadow text-gray-900 p-2 rounded-md cursor-pointer">
              Yet another task
            </div>
          </div>

          <div className="w-full mt-2 overflow-hidden p-2 bg-gray-300 rounded-b-xl shrink-0">
            <button
              className="w-full text-left px-3 py-2 cursor-pointer rounded-md hover:bg-gray-400 active:scale-95 transform ease-in duration-200
                "
            >
              + Add a card
            </button>
          </div>
        </div>

        {/* --- IN PROCESS COLUMN --- */}
        <div className="bg-gray-200 rounded-xl flex flex-col">
          <div className="w-full border-b border-zinc-100 p-2 rounded-t-xl shrink-0">
            <h4 className="text-gray-700 font-semibold text-xl">In Process</h4>
          </div>

          {/* FIX 3: Repeated */}
          <div className="p-2 flex flex-col gap-2 overflow-y-auto scrollbar-pretty max-h-[70vh]">
            <div className="bg-white custom-shadow text-gray-900 p-2 rounded-md cursor-pointer">
              Pending task
            </div>
            <div className="bg-white custom-shadow text-gray-900 p-2 rounded-md cursor-pointer">
              Pending task
            </div>
            <div className="bg-white custom-shadow text-gray-900 p-2 rounded-md cursor-pointer">
              Pending task
            </div>
            <div className="bg-white custom-shadow text-gray-900 p-2 rounded-md cursor-pointer">
              Pending task
            </div>
            <div className="bg-white custom-shadow text-gray-900 p-2 rounded-md cursor-pointer">
              Pending task
            </div>
          </div>

          <div className="w-full mt-2 overflow-hidden p-2 bg-gray-300 rounded-b-xl shrink-0">
            <button
              className="w-full text-left px-3 py-2 cursor-pointer rounded-md hover:bg-gray-400 active:scale-95 transform ease-in duration-200
                "
            >
              + Add a card
            </button>
          </div>
        </div>

        {/* --- DONE COLUMN --- */}
        <div className="bg-gray-200 rounded-xl flex flex-col">
          <div className="w-full border-b border-zinc-100 p-2 rounded-t-xl shrink-0">
            <h4 className="text-gray-700 font-semibold text-xl">Done</h4>
          </div>

          {/* FIX 3: Repeated */}
          <div className="p-2 flex flex-col gap-2 overflow-y-auto scrollbar-pretty max-h-[70vh]">
            <div className="bg-white custom-shadow text-gray-900 p-2 rounded-md cursor-pointer">
              Completed task
            </div>
            <div className="bg-white custom-shadow text-gray-900 p-2 rounded-md cursor-pointer">
              Completed task
            </div>
          </div>

          <div className="w-full mt-2 overflow-hidden p-2 bg-gray-300 rounded-b-xl shrink-0">
            <button
              className="w-full text-left px-3 py-2 cursor-pointer rounded-md hover:bg-gray-400 active:scale-95 transform ease-in duration-200
                "
            >
              + Add a card
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BoardPage;
