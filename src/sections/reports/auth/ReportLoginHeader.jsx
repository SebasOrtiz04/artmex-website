import { Typography } from "@material-tailwind/react";

export default function ReportLoginHeader() {
    return (
        <div className="flex flex-col items-center gap-2 py-5 mb-6">

            <div className="bg-indigo-50 rounded-full p-2 shadow-lg">
                <div
                    className="w-16 h-16 bg-contain opacity-60 bg-center bg-no-repeat"
                    style={{
                        backgroundImage:
                            'url("../img/logo.png")'
                    }}
                />
            </div>

            <Typography variant="caption" className="text-gray-500">
                ERP
            </Typography>
            <Typography variant="h1" className="text-[18px] font-bold text-indigo-900">
                Art•Mex Imports•Corp
            </Typography>
        </div>
    )
}
