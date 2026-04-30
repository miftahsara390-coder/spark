function CategoryFilter() {
  return (
    <div className="flex gap-2 mt-4">
      <button className="bg-orange-400 text-white px-4 py-1 rounded-full">
        All
      </button>
      <button className="bg-gray-200 px-4 py-1 rounded-full">
        Creative
      </button>
      <button className="bg-gray-200 px-4 py-1 rounded-full">
        Wellness
      </button>
      <button className="bg-gray-200 px-4 py-1 rounded-full">
        Social
      </button>
    </div>
  );
}

export default CategoryFilter;