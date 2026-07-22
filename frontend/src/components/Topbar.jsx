export default function Topbar() {
    return (
        <header className="h-20 border-b border-slate-800 bg-slate-900 flex items-center justify-between px-8">

            <h1 className="text-2xl font-bold">
                Student Performance Analytics
            </h1>

            <div className="flex items-center gap-4">

                <div className="text-right">
                    <p className="font-semibold">
                        Teacher
                    </p>

                    <p className="text-sm text-slate-400">
                        teacher@example.com
                    </p>
                </div>

                <div className="w-12 h-12 rounded-full bg-cyan-500" />

            </div>

        </header>
    );
}
