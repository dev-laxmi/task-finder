import Banner from "./components/Banner/Banner";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import TaskBoard from "./components/Task/TaskBoard";
import TasksProvider from "./context/Context";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
	return (
		<TasksProvider>
			<Header />
			<div className="flex flex-col items-center">
				<Banner />
				<TaskBoard />
			</div>
			<Footer />

			<ToastContainer
				position="top-right"
				autoClose={5000}
				hideProgressBar={false}
				newestOnTop={false}
				closeOnClick
				rtl={false}
				pauseOnFocusLoss
				draggable
				pauseOnHover
				theme="dark"
			/>
		</TasksProvider>
	);
}

export default App;
