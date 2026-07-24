import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function Layout({ children }) {
    return (
        <div className="h-screen flex overflow-hidden bg-[#d9dde3]">

            {/* Left Navigation */}
            <Sidebar />

            {/* Right Side */}
            <div className="flex flex-col flex-1 overflow-hidden">

                {/* Top Blue Bar */}
                <Navbar />

                {/* Main Content */}
                <main className="flex-1 overflow-auto bg-[#e6e9ef] p-4">

                    <div className="bg-white border border-[#8d8d8d] shadow-[inset_0_1px_0_#ffffff] min-h-full p-4">

                        {children}

                    </div>

                </main>

            </div>

        </div>
    );
}
