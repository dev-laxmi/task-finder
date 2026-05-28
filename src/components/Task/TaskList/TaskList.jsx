/* eslint-disable react/prop-types */
import { useTasks } from "../../../context/Context";
import TaskTableBody from "./TaskTableBody";
import TaskTableHeader from "./TaskTableHeader";

const TaskList = ({ onEdit }) => {
	const tasks = useTasks();

	return (
		<div className="overflow-auto">
			<table className="table-fixed overflow-auto xl:w-full">
				<TaskTableHeader />
				<tbody>
					{tasks.map((task) => (
						<TaskTableBody
							key={task.id}
							task={task}
							onEdit={onEdit}
						/>
					))}
				</tbody>
			</table>
		</div>
	);
};

export default TaskList;
