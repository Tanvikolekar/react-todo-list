
function Button({addTask}){
    return(
        <>
        <div
        onClick={addTask}
         className="border-4 border-red-300 w-30 h-15 rounded-xl text-center mt-2 text-red-500 bg-red-100 font-bold text-2xl py-2">Add</div>
        </>
    );
}
export default Button