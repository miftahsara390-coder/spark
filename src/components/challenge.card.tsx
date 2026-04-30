
function ChallengeCard() {
  return (
    <div className="bg-[#f3d9a7] rounded-2xl p-4 mt-4 shadow">
      
    
      <span className="bg-orange-200 text-orange-700 px-3 py-1 rounded-full text-xs">
        creative
      </span>

 
      <h3 className="mt-3 font-bold text-lg">
        write a story in 6 words
      </h3>

      <p className="text-sm text-gray-700 mt-2">
        push your creativity using only six words
      </p>

   
      <button className="mt-4 bg-orange-500 text-black px-0 py-3 rounded-full w-full">
        Mark As Done
      </button>

    </div>
  );
}

export default ChallengeCard;