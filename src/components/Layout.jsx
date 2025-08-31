import React from "react";
import { Outlet, useLocation, Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Categories from "./CategoriesList";



const Layout = () => {
  const location = useLocation()
  const pageLocation = location.pathname.split('/')
  const filteredLocation = pageLocation.filter(page => page !== '')

  return (
    <section className="flex flex-col min-h-screen">
      <section className="top-0 sticky z-50 bg-background shadow py-5 space-y-10 ">
        <Navbar />
        
      </section>

      <div className="flex-1 container mx-auto space-y-9 relative mb-5 px-3">
        <p className="capitalize text-sm my-5 font-light font-family-Playfair">
          {filteredLocation.length ? (
            <>
              <Link to="/">Home</Link>
              {filteredLocation.map((location, i) => (
                <React.Fragment key={i}>
                  {" > "}
                  <Link to={`${filteredLocation.slice(0, i + 1).join('/')}`}>{location}</Link>
                </React.Fragment>
              ))}
            </>
          ) : null}
        </p>
        <Outlet />
   
      </div>

      <Footer />
    </section>
  );
};

export default Layout;
