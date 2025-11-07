function NoteCard({ note, onDelete }) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition duration-300">
      <h2 className="text-xl font-semibold text-blue-700">{note.title}</h2>
      <p className="text-gray-700 mt-2 whitespace-pre-wrap">{note.content}</p>
      <div className="flex justify-between items-center mt-4 text-sm text-gray-500">
        <span>{note.date}</span>
        <button
          onClick={onDelete}
          className="text-red-500 hover:text-red-700 font-medium"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default NoteCard;
