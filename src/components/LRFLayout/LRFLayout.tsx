import React from "react";
import { Outlet } from "react-router-dom";
import "./LRFLayout.scss";

const LRFLayout = () => {
  return (
    <>
      <main className='flex items-center justify-center relative md:h-screen auth-wrapper'>
        <section className='flex relative auth-card rounded-3xl'>
          <div className="auth-form-wrapper">
            <Outlet />
          </div>
        </section>
      </main>
    </>
  );
};

export default React.memo(LRFLayout);
