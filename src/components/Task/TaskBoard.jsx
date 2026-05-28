import TaskBoardActions from "./TaskBoardActions";
import TaskList from "./TaskList/TaskList";
import { useState } from "react";
import AddTaskModal from "./AddTaskModal";
import { useTasks } from "../../context/Context";

const TaskBoard = () => {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [taskToUpdate, setTaskToUpdate] = useState(null);
	const tasks = useTasks();

	const handleTaskEdit = (task) => {
		setIsModalOpen(true);
		setTaskToUpdate(task);
	};

	const handleCloseModal = () => {
		setTaskToUpdate(null);
		setIsModalOpen(false);
	};

	return (
		<>
			{isModalOpen && (
				<AddTaskModal
					taskToUpdate={taskToUpdate}
					onHandleClose={handleCloseModal}
				/>
			)}

			<section className="mb-20" id="tasks">
				<div className="container">
					<div className="rounded-xl border border-[rgba(206,206,206,0.12)] bg-[#1D212B] px-6 py-8 md:px-9 md:py-16">
						<TaskBoardActions
							onHandleAddTask={() => setIsModalOpen(true)}
						/>

						{tasks.length > 0 ? (
							<TaskList onEdit={handleTaskEdit} />
						) : (
							<p className="text-center text-2xl font-medium">
								There is no Task
							</p>
						)}
					</div>
				</div>
			</section>
		</>
	);
};

export default TaskBoard;
