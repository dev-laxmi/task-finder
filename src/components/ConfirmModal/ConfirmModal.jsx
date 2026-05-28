/* eslint-disable react/prop-types */
const ConfirmModal = ({ text, onClose, onConfirm }) => {
	return (
		<div className="fixed top-0 left-0 w-screen h-screen z-50 bg-black/60 backdrop-blur-sm overflow-y-auto">
			<div className="mx-auto my-10 w-full max-w-[440px] rounded-xl border border-[#FEFBFB]/[36%] bg-[#191D26] p-6 max-md:px-4 lg:my-20 ">
				<div className=" space-y-2 border-b pb-6 border-gray-700">
					<h3 className="text-2xl font-medium mb-8">Are You Sure?</h3>
					<p>Do you want to delete {text} task?</p>
				</div>
				<div className="mt-6 flex justify-end space-x-4">
					<button
						className="border border-[#74766F] rounded-lg py-2 px-5 flex items-center justify-center gap-2 text-black dark:text-gray-200 bg-red-600 font-semibold text-sm"
						onClick={onClose}
					>
						Cancel
					</button>
					<button
						onClick={onConfirm}
						type="button"
						className="rounded bg-blue-600 px-4 py-2 text-white transition-all hover:opacity-80"
					>
						Confirm
					</button>
				</div>
			</div>
		</div>
	);
};

export default ConfirmModal;
