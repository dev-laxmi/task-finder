import logo from "../../assets/lws-logo-en.svg";

const Header = () => {
	return (
		<nav className="py-6 md:py-8 fixed top-0 w-full !bg-[#fff] z-50">
			<div className="container mx-auto flex items-center justify-between gap-x-6">
				<a href="/">
					<h4 className="text-2xl font-bold text-black">Tasker</h4>
				</a>
			</div>
		</nav>
	);
};

export default Header;
