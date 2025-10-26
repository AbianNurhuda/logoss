'use client';

export default function Home() {
  return (
    <div className="bg-light">
      {/* Navigation */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div className="container">
          <a className="navbar-brand" href="#">
            <img src="/LOGOS_COFFEE_restred_navbar.png" alt="Logo" width="30" height="30" className="d-inline-block align-text-top" />
            Logos Coffee
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><a className="nav-link active" href="#">Home</a></li>
              <li className="nav-item"><a className="nav-link" href="#about">About</a></li>
              <li className="nav-item"><a className="nav-link" href="#menu">Menu</a></li>
              <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
              <li className="nav-item"><a className="nav-link btn btn-outline-light btn-sm ms-2" href="/login">Login</a></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        className="vh-100 d-flex align-items-center justify-content-center"
        style={{
          background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(/header.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          marginTop: '56px'
        }}
      >
        <div className="container text-center text-white">
          <h1 className="display-4 fw-bold mb-4">Welcome to Logos Coffee</h1>
          <p className="lead mb-4">Discover the finest coffee experience in town</p>
          <a href="#menu" className="btn btn-primary btn-lg px-4">View Menu</a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-5 bg-white">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2 className="display-6 fw-bold mb-4">Our Story</h2>
              <p className="lead">
                At Logos Coffee, we believe in serving the highest quality coffee with a perfect blend 
                of tradition and innovation. Our beans are sourced from the finest plantations around the world.
              </p>
            </div>
            <div className="col-md-6">
              <img src="/coffee-beans.jpg" alt="About Us" className="img-fluid rounded shadow" />
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center display-6 fw-bold mb-5">Our Coffee Menu</h2>
          <div className="row g-4">
            {/* Product Cards */}
            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <img src="/gayo.jpg" className="card-img-top" alt="Arabica Gayo" style={{height: '200px', objectFit: 'cover'}} />
                <div className="card-body">
                  <h5 className="card-title">Arabica Gayo</h5>
                  <p className="card-text">Premium coffee from Aceh with rich flavor and aroma</p>
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="h5 mb-0 text-primary">Rp 35.000</span>
                    <button className="btn btn-primary btn-sm">Add to Cart</button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <img src="/gayo2.jpg" className="card-img-top" alt="Gayo Coffee" style={{height: '200px', objectFit: 'cover'}} />
                <div className="card-body">
                  <h5 className="card-title">Gayo Coffee</h5>
                  <p className="card-text">Traditional Aceh coffee with authentic taste</p>
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="h5 mb-0 text-primary">Rp 30.000</span>
                    <button className="btn btn-primary btn-sm">Add to Cart</button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <img src="/post-arabika.jpg" className="card-img-top" alt="Arabica Blend" style={{height: '200px', objectFit: 'cover'}} />
                <div className="card-body">
                  <h5 className="card-title">Arabica Blend</h5>
                  <p className="card-text">Special blend of arabica beans for unique experience</p>
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="h5 mb-0 text-primary">Rp 40.000</span>
                    <button className="btn btn-primary btn-sm">Add to Cart</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Tambahan produk */}
            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <img src="/bairsta.jpg" className="card-img-top" alt="Bairsta Coffee" style={{height: '200px', objectFit: 'cover'}} />
                <div className="card-body">
                  <h5 className="card-title">Bairsta Coffee</h5>
                  <p className="card-text">Specialty coffee with smooth texture</p>
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="h5 mb-0 text-primary">Rp 32.000</span>
                    <button className="btn btn-primary btn-sm">Add to Cart</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <img src="/bijj.jpg" className="card-img-top" alt="Biji Coffee" style={{height: '200px', objectFit: 'cover'}} />
                <div className="card-body">
                  <h5 className="card-title">Biji Special</h5>
                  <p className="card-text">Carefully selected coffee beans</p>
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="h5 mb-0 text-primary">Rp 28.000</span>
                    <button className="btn btn-primary btn-sm">Add to Cart</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <img src="/coldbrew.jpg" className="card-img-top" alt="Cold Brew" style={{height: '200px', objectFit: 'cover'}} />
                <div className="card-body">
                  <h5 className="card-title">Cold Brew</h5>
                  <p className="card-text">Refreshing cold brewed coffee</p>
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="h5 mb-0 text-primary">Rp 25.000</span>
                    <button className="btn btn-primary btn-sm">Add to Cart</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cafe Interior Section */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <img src="/interior.jpg" alt="Cafe Interior" className="img-fluid rounded shadow" />
            </div>
            <div className="col-md-6">
              <h2 className="display-6 fw-bold mb-4">Our Cozy Space</h2>
              <p className="lead">
                Enjoy our comfortable and warm atmosphere perfect for working, relaxing, or meeting friends. 
                Our interior is designed to give you the best coffee experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center display-6 fw-bold mb-5">Contact Us</h2>
          <div className="row">
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input type="text" className="form-control" placeholder="Your Name" />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" placeholder="your@email.com" />
              </div>
              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea className="form-control" rows={4} placeholder="Your message..."></textarea>
              </div>
              <button className="btn btn-primary w-100">Send Message</button>
            </div>
            <div className="col-md-6">
              <div className="p-4">
                <h5>Visit Our Cafe</h5>
                <p>📍 Jl. Coffee Street No. 123, Jakarta</p>
                <p>📞 +62 812-3456-7890</p>
                <p>🕒 Open: 7:00 AM - 10:00 PM</p>
                <div className="mt-4">
                  <img src="/interior.jpg" alt="Cafe Map" className="img-fluid rounded shadow" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-4">
        <div className="container text-center">
          <p>&copy; 2024 Logos Coffee. All rights reserved.</p>
          <div className="mt-2">
            <img src="/LOGOS_COFFEE_restred_navbar.png" alt="Logo" width="20" height="20" className="me-2" />
            <small>Premium Coffee Experience</small>
          </div>
        </div>
      </footer>
    </div>
  );
}