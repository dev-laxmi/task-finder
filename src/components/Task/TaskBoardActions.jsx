/* eslint-disable react/prop-types */
import { useState } from "react";
import { useTasksDispatch } from "../../context/Context";
import SearchTask from "./SearchTask";
import ConfirmModal from "../ConfirmModal/ConfirmModal";

const TaskBoardActions = ({ onHandleAddTask }) => {
	const [confirmModal, setConfirmModal] = useState(false);
	const dispatch = useTasksDispatch();

	const handleDeleteAllTask = () => {
		setConfirmModal(true);
	};

	const onConfirm = () => {
		dispatch({
			type: "DELETE_ALL_TASK",
		});
		setConfirmModal(false);
	};

	const onClose = () => {
		setConfirmModal(false);
	};

	return (
		<>
			{confirmModal && (
				<ConfirmModal
					text="all"
					onConfirm={onConfirm}
					onClose={onClose}
				/>
			)}

			<div className="mb-14 items-center justify-between sm:flex">
				<h2 className="text-2xl font-semibold max-sm:mb-4">
					Your Tasks
				</h2>
				<div className="flex items-center space-x-5">
					<SearchTask />

					<button
						onClick={onHandleAddTask}
						className="rounded-md bg-blue-500 px-3.5 py-2.5 text-sm font-semibold"
					>
						Add Task
					</button>
					<button
						onClick={handleDeleteAllTask}
						className="rounded-md bg-red-500 px-3.5 py-2.5 text-sm font-semibold"
					>
						Delete All
					</button>
				</div>
			</div>
		</>
	);
};

export default TaskBoardActions;
