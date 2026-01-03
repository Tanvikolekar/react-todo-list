function TaskList({tasks ,deleteTask}){
    return(
        <>
        <div className="mx-90">
            <h1 className="mb-5 text-3xl text-red-400">Task-List</h1>
      <ul className="space-y-3">
        {tasks.map((task, index) => (
          <li
            key={index}
            className="bg-red-100 text-red-600 text-2xl p-3 rounded-lg shadow flex justify-between"
          >
            <span>{task}</span>
            <button
              onClick={() => deleteTask(index)}
              className="bg-red-100 text-white px-3 py-1 rounded hover:bg-red-200"
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
        
        </>
    )
}

export default TaskList