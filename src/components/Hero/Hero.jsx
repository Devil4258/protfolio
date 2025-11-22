import React from "react";
import PersonImg from "../../assets/me.jpg";

const Hero = () => {
  return (
    <div className="dark:bg-black dark:text-white">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 place-items-center">
          <div className="">
            <img className="h-[700px] py-14" src={PersonImg} alt="" />
          </div>
          <div className="space-y-3 ">
            <p className="text-primary">Hello I'm Asif Mahmud</p>
            <h1 className="text-5xl font-semibold">Full Stack Web Developer</h1>
            <p>
              I am a passionate full-stack web developer with expertise in
              creating dynamic and responsive web applications. I love to work
              with modern technologies and continuously improve my skills.
            </p>
            <button className="uppercase bg-primary hover:bg-primary/80 duration-500 py-2 px-6 text-white">
              About me
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
