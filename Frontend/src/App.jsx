import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import BoardPage from "./features/board/BoardPage";

const App = () => {
  return (
    <>
      <div className="w-full h-screen flex flex-col">
        <Header />
        <div className="flex flex-1 min-h-0">
          <Sidebar />
          <BoardPage />
        </div>
      </div>
    </>
  );
};

export default App;
