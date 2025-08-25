import React, { useRef } from "react";

const categories = [
  { name: "All", id: "0" },
  { name: "Chinese television dramas", id: "35" }, // Example ID
  { name: "Music", id: "10" },
  { name: "Nollywood", id: "24" },
  { name: "Martial Arts Movies", id: "28" },
  { name: "JavaScript", id: "27" },
  { name: "Live", id: "0" }, // Live will need search
  { name: "Mixes", id: "0" },
  { name: "Daughters", id: "0" },
  { name: "Romantic comedies", id: "0" },
  { name: "Skills", id: "0" },
  { name: "Computer files", id: "0" },
  { name: "Thrillers", id: "0" }
];

const Pageheader = ({ selectedCategory, setSelectedCategory }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -200 : 200,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="flex items-center bg-white sticky top-14 z-50 px-2 md:ml-56">
      <button
        onClick={() => scroll("left")}
        className="px-2 py-1 text-xl font-bold rounded hover:bg-gray-200"
      >
        ‹
      </button>

      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto scrollbar-hide py-2 mx-2"
      >
        {categories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1 whitespace-nowrap rounded-lg text-sm ${
              selectedCategory.name === cat.name
                ? "bg-black text-white"
                : "bg-gray-200 text-black dark:bg-zinc-700 dark:text-white hover:bg-gray-300"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <button
        onClick={() => scroll("right")}
        className="px-2 py-1 text-xl font-bold rounded hover:bg-gray-200"
      >
        ›
      </button>
    </div>
  );
};

export default Pageheader;

/*export default CategoryBar;*/


/*const Pageheader = () => {

  return (

    <div className='overflow-x-hidden relative'>
        <div className='flex whitespace-nowrap gap-3 transition-transform w-[max-content] ml-60'>
            <button className='border border-gray-300 hover:bg-black py-1 px-3 rounded-lg whitespace-nowrap cursor-pointer text-white bg-black text-sm font-semibold'>
                All
            </button>
            <button className='border border-gray-300 hover:bg-gray-200 py-1 px-3 rounded-lg whitespace-nowrap cursor-pointer bg-gray-100 text-sm font-semibold'>
              Chinese television dramas 
            </button>
            <button className='border border-gray-300 hover:bg-gray-200 py-1 px-3 rounded-lg whitespace-nowrap cursor-pointer bg-gray-100 text-sm font-semibold'>
              Music
            </button>
            <button className='border border-gray-300 hover:bg-gray-200 py-1 px-3 rounded-lg whitespace-nowrap cursor-pointer bg-gray-100 text-sm font-semibold'>
              Nollywood
            </button>
            <button className='border border-gray-300 hover:bg-gray-200 py-1 px-3 rounded-lg whitespace-nowrap cursor-pointer bg-gray-100 text-sm font-semibold'>
              Martial Arts Movies
            </button>
            <button className='border border-gray-300 hover:bg-gray-200 py-1 px-3 rounded-lg whitespace-nowrap cursor-pointer bg-gray-100 text-sm font-semibold'>
              JavaScript
            </button>
            <button className='border border-gray-300 hover:bg-gray-200 py-1 px-3 rounded-lg whitespace-nowrap cursor-pointer bg-gray-100 text-sm font-semibold'>
              Live
            </button>
            <button className='border border-gray-300 bg-gray-100 hover:bg-gray-200 py-1 px-3 rounded-lg whitespace-nowrap cursor-pointer text-sm font-semibold'>
                Mixes
            </button>
            <button className='border border-gray-300 hover:bg-gray-200 py-1 px-3 rounded-lg whitespace-nowrap cursor-pointer bg-gray-100 text-sm font-semibold'>
                Daughters
            </button>
            <button className='border border-gray-300 hover:bg-gray-200 py-1 px-3 rounded-lg whitespace-nowrap cursor-pointer bg-gray-100 text-sm font-semibold'>
                Romantic comedies
            </button>
            <button className='border border-gray-300 hover:bg-gray-200 py-1 px-3 rounded-lg whitespace-nowrap cursor-pointer bg-gray-100 text-sm font-semibold'>
                Skills
            </button>
            <button className='border border-gray-300 hover:bg-gray-200 py-1 px-3 rounded-lg whitespace-nowrap cursor-pointer bg-gray-100 text-sm font-semibold'>
                Computer files
            </button>
            <button className='border border-gray-300 hover:bg-gray-200 py-1 px-3 rounded-lg whitespace-nowrap cursor-pointer bg-gray-100 text-sm font-semibold'>
                Thrillers
            </button>
        </div>
      
    </div>

  )
}
*/ 
