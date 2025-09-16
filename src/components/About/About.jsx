import React from "react";
import "./About.css";
import about_img from "../../assets/about.png";
import play_icon from "../../assets/play-icon.png";

const About = ({ setPlayState }) => {
  return (
    <div className="about">
      <div className="about-left">
        <img src={about_img} alt="" className="about-img" />
        <img
          src={play_icon}
          alt=""
          className="play-icon"
          onClick={() => {
            setPlayState(true);
          }}
        />
      </div>

      <div className="about-right">
        <h3>ABOUT UNIVERSITY</h3>
        <h2>Nurturing Tomorrow's Leaders Today</h2>
        <p>
          Education Focus At the heart of our mission lies a simple belief: the
          leaders of tomorrow are sitting in the classrooms of today. By
          nurturing curiosity, instilling strong values, and equipping students
          with essential skills, we prepare them to face challenges with
          confidence. Education is not just about academics—it’s about shaping
          responsible citizens and visionary leaders who will guide the future.
        </p>
        <p>
          Youth Development / NGO Tomorrow’s progress depends on the strength of
          today’s youth. We are committed to nurturing young minds by providing
          guidance, mentorship, and opportunities that help them realize their
          potential. By empowering children and youth with knowledge,
          compassion, and resilience, we are building a generation of leaders
          who will bring positive change to society. 3. Corporate / Training &
          Development Strong organizations thrive on strong leaders. By
          investing in people today, we are shaping the innovators, managers,
          and decision-makers of tomorrow. Our commitment lies in providing
          training, mentorship, and opportunities that cultivate leadership
          qualities. With the right support, today’s employees will evolve into
          tomorrow’s leaders, driving success and sustainability. 4.
          Inspirational / Vision Statement The future is shaped not in some
          distant horizon, but in the actions we take today. By nurturing
          talents, fostering character, and encouraging innovation, we ensure
          that the leaders of tomorrow are prepared to take on the world. Every
          step we take now is an investment in a brighter, stronger, and more
          compassionate future. Do you want me to make these shorter
          motivational paragraphs (like for a website hero section) or longer
          descriptive ones (like for a brochure or mission statement)?
        </p>

        <p>
          Corporate / Training & Development Strong organizations thrive on
          strong leaders. By investing in people today, we are shaping the
          innovators, managers, and decision-makers of tomorrow. Our commitment
          lies in providing training, mentorship, and opportunities that
          cultivate leadership qualities. With the right support, today’s
          employees will evolve into tomorrow’s leaders, driving success and
          sustainability.
        </p>
      </div>
    </div>
  );
};

export default About;
