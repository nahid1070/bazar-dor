import TodaysDate from "../Global/TodaysDate";

function Logo() {

    return (
        <>
        <div 
            className="bg-[#05893e] w-11 h-11 rounded-xl 
            flex justify-center items-center">
            <span>🛒</span>
        </div>

        <div>
            <h1 className="text-2xl font-semibold tracking-tight">বাজার দর</h1>
            <TodaysDate />
        </div>
        </>
    );
}

export default Logo