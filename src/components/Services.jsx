function Services() {
  return (
    <section class="services">
  {/* <!-- Left content --> */}
  <div class="services-text">
    <span class="pill">Services</span>

    <h2>
      Explore our full range of coaching,
      training, and tennis experiences.
      From first serve to match point —
      we've got the right program for you.
    </h2>

    <button class="btn">
      Explore More <span>↗</span>
    </button>
  </div>

  {/* <!-- Cards --> */}
  <div class="services-cards">
    {/* <!-- Large card --> */}
    <div class="card large">
      <span class="card-pill">Training Programs</span>
      <p class="card-text">
        Programs designed for all ages and abilities.
      </p>
      <div class="card-arrow">↗</div>
    </div>

    {/* <!-- Small card --> */}
    <div class="card small">
      <span class="card-pill">Court Access</span>
      <h3>Hourly Court Rental</h3>
      <p>
        Step into a space built for players —
        to grow, compete, and thrive.
      </p>

      <div class="nav-arrows">
        <span>←</span>
        <span>→</span>
      </div>
    </div>
  </div>
</section>
  );
}

export default Services;
