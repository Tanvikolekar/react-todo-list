function InputBox({task , setTask}) {
  return (
    <input
      type="text"
      placeholder="Enter Your Task.........."
      value ={task}
      onChange={(e) =>setTask(e.target.value)}
      className="border-4 border-red-300 w-150 h-15 px-3 rounded-xl mt-2 text-red-500"
    />
  );
}
export default InputBox