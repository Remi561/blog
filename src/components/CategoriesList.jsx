import React, { useEffect, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { useBlogContext } from "../contexts/Blog";
import { Link } from "react-router";

const Categories = () => {
  const scrollRef = useRef(null);
  // const [showRight, setShowRight] = useState(false);
  // const [showLeft, setShowLeft] = useState(false);

  const { scroll } = useBlogContext();

  const handleScroll = (direction) => {
    scroll(direction, scrollRef);
  };
  const categories = [
    { name: "sport", image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "tech", image: "https://images.unsplash.com/photo-1714846201670-1c5721196c7a?q=80&w=1587&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "health", image: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "fashion", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "food", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "travel", image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1642&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "business", image: "https://images.unsplash.com/photo-1664575602276-acd073f104c1?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "entertainment", image: "https://images.unsplash.com/photo-1470020618177-f49a96241ae7?q=80&w=1588&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "lifestyle", image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1598&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "culture", image: "https://images.unsplash.com/photo-1603486037214-4fec4016a9bf?q=80&w=1527&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "science", image: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "world", image: "https://images.unsplash.com/photo-1589519160732-57fc498494f8?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  ]
  // const updateArrow = () => {
  //   if (!el) return;
  //   const maxScroll = el.scrollWidth - el.clientWidth;

  //   setShowLeft(el.scrollLeft > 0);
  //   setShowRight(el.scrollLeft < maxScroll);
  // };

  // useEffect(() => {
  //   if (!el) return;
  //   updateArrow();
  //   el.addEventListener("scroll", updateArrow);

  //   return () => removeEventListener("scroll", updateArrow);
  // }, []);

  return (
    <section className=" ">
      <div className=" rounded-xl bg-gray-200 py-2 px-3 flex relative ">
        <ul
          ref={scrollRef}
          className="flex items-center mx-auto overflow-x-auto space-x-4 scroll-smooth snap-x scroll-px-6 w-[calc(100%-60px)] px-2 no-scrollbar"
        >
          
          {categories.map(list => (
            <li key={list.name} className=" w-[130px] h-[39px] overflow-auto  relative  rounded-xl flex-shrink-0 snap-start ">
            <img
              src={list.image}
              alt={list.name}
              className="inline-block w-full h-full overflow-hidden"
            />
            <Link to={list.name} className="absolute inset-0 bg-white/0.5 backdrop-blur-xs flex justify-center items-center overflow-hidden text-white capitalize font-family-Playfair">
              #{list.name}
            </Link>
          </li>
          ))}
        </ul>
        {}
        <button
          onClick={() => handleScroll("left")}
          className="absolute left-0 rounded-l-2xl px-2 w-10 z-10 bg-gray-200 inset-y-0"
        >
          <FaChevronLeft />
        </button>
        <button
          onClick={() => handleScroll("right")}
          className="absolute right-0 rounded-r-2xl px-2 w-10 z-10 bg-gray-200 inset-y-0"
        >
          <FaChevronRight />
        </button>
      </div>
    </section>
  );
};

export default Categories;
