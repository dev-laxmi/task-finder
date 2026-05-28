/* eslint-disable react/prop-types */
import { useState } from "react";
import StarIcon from "../../../assets/icon/StarIcon";
import { useTasksDispatch } from "../../../context/Context";
import ConfirmModal from "../../ConfirmModal/ConfirmModal";

const TaskTableBody = ({ task, onEdit }) => {
	const [confirmModal, setConfirmModal] = useState(false);
	const [id, setId] = useState(null);
	const dispatch = useTasksDispatch();

	const onConfirm = () => {
		dispatch({
			type: "DELETE_TASK",
			payload: id,
		});
		setConfirmModal(false);
	};

	const onClose = () => {
		setConfirmModal(false);
	};

	const handleDeleteTask = (id) => {
		setConfirmModal(true);
		setId(id);
	};

	const handleFavouriteTask = (id) => {
		dispatch({
			type: "FAVOURITE_TASK",
			payload: id,
		});
	};

	return (
		<>
			{confirmModal && (
				<ConfirmModal
					text="this"
					onConfirm={onConfirm}
					onClose={onClose}
				/>
			)}

			<tr className="border-b border-[#2E3443] [&>td]:align-baseline [&>td]:px-4 [&>td]:py-2">
				<td>
					<span
						className="cursor-pointer"
						onClick={() => handleFavouriteTask(task.id)}
					>
						<StarIcon isFavourite={task.isFavourite} />
					</span>
				</td>

				<td>{task.title}</td>

				<td>
					<div>{task.description}</div>
				</td>

				<td>
					<ul className="flex justify-center gap-1.5 flex-wrap">
						{task.tags.map((tag, index) => (
							<li key={index}>
								<span className="inline-block h-5 whitespace-nowrap rounded-[45px] bg-[#00D991A1] px-2.5 text-sm capitalize text-[#F4F5F6]">
									{tag}
								</span>
							</li>
						))}
					</ul>
				</td>

				<td className="text-center">{task.priority}</td>

				<td>
					<div className="flex items-center justify-center space-x-3">
						<button
							onClick={() => handleDeleteTask(task.id)}
							className="text-red-500"
						>
							Delete
						</button>

						<button
							onClick={() => onEdit(task)}
							className="text-blue-500"
						>
							Edit
						</button>
					</div>
				</td>
			</tr>
		</>
	);
};

export default TaskTableBody;
