import { useState } from 'react';
import './App.css';

const users = [
  {
    id: 1,
    email: 'sarah@example.com',
    password: 'sarah123',
    name: 'Sarah Khan',
    role: 'Product Designer',
    company: 'Bright Studio',
    location: 'Karachi, Pakistan',
    membership: 'Premium',
  },
  {
    id: 2,
    email: 'ali@example.com',
    password: 'ali123',
    name: 'Ali Raza',
    role: 'Frontend Developer',
    company: 'Pixel Works',
    location: 'Lahore, Pakistan',
    membership: 'Standard',
  },
  {
    id: 3,
    email: 'amna@example.com',
    password: 'amna123',
    name: 'Amna Javed',
    role: 'Marketing Manager',
    company: 'Next Wave',
    location: 'Islamabad, Pakistan',
    membership: 'Gold',
  },
];

const testimonials = [
  {
    id: 1,
    name: 'Hassan Mir',
    role: 'Startup Founder',
    text: 'This dashboard made our small team feel organized from day one. It is simple, fast, and easy to trust.',
  },
  {
    id: 2,
    name: 'Maham Tariq',
    role: 'Operations Lead',
    text: 'The onboarding flow is smooth and clear. Even our non-technical users were comfortable in minutes.',
  },
  {
    id: 3,
    name: 'Usman Iqbal',
    role: 'Freelance Consultant',
    text: 'I like how clean the experience feels. It gives just enough information without becoming overwhelming.',
  },
];

function HomePage({
  email,
  password,
  error,
  onEmailChange,
  onPasswordChange,
  onSubmit,
}) {
  return (
    <div className="app-shell">
      <header className="hero-section">
        <nav className="navbar">
          <div className="brand-block">
            <span className="brand-mark">N</span>
            <div>
              <p className="brand-name">NovaSpace</p>
              <p className="brand-tag">Simple team access portal</p>
            </div>
          </div>

          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#footer">Contact</a>
            <a className="sign-in-button" href="#signin">
              Sign In
            </a>
          </div>
        </nav>

        <div className="hero-content" id="home">
          <section className="banner-copy">
            <p className="eyebrow">Welcome to NovaSpace</p>
            <h1>Launch a clean and friendly user portal in minutes.</h1>
            <p className="banner-text">
              This demo home page includes a navbar, banner, testimonials,
              footer, and a mock sign-in flow powered by a simple array of
              users with no database involved.
            </p>

            <div className="stats-row">
              <div className="stat-card">
                <strong>3</strong>
                <span>Demo accounts ready</span>
              </div>
              <div className="stat-card">
                <strong>100%</strong>
                <span>Frontend only login</span>
              </div>
              <div className="stat-card">
                <strong>1 page</strong>
                <span>Easy to customize</span>
              </div>
            </div>
          </section>

          <section className="signin-card" id="signin">
            <p className="card-label">Demo Login</p>
            <h2>Sign in to view user details</h2>
            <p className="signin-help">
              Use one of the sample accounts shown below.
            </p>

            <form onSubmit={onSubmit} className="signin-form">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) => onEmailChange(event.target.value)}
              />

              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => onPasswordChange(event.target.value)}
              />

              {error ? <p className="error-text">{error}</p> : null}

              <button type="submit" className="primary-button">
                Login
              </button>
            </form>

            <div className="demo-users">
              <p>Demo users:</p>
              <ul>
                {users.map((user) => (
                  <li key={user.id}>
                    <strong>{user.email}</strong> / {user.password}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </header>

      <main>
        <section className="testimonials-section" id="testimonials">
          <div className="section-heading">
            <p className="eyebrow">Testimonials</p>
            <h2>What people say about the experience</h2>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((item) => (
              <article className="testimonial-card" key={item.id}>
                <p className="testimonial-text">"{item.text}"</p>
                <h3>{item.name}</h3>
                <span>{item.role}</span>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer" id="footer">
        <div>
          <p className="brand-name">NovaSpace</p>
          <p>Clean homepage and frontend-only demo authentication.</p>
        </div>
        <p>contact@novaspace.demo</p>
      </footer>
    </div>
  );
}

function UserDashboard({ user, onLogout }) {
  return (
    <div className="dashboard-shell">
      <div className="dashboard-card">
        <div className="dashboard-topbar">
          <div>
            <p className="eyebrow">User Dashboard</p>
            <h1>Welcome, {user.name}</h1>
          </div>

          <button type="button" className="secondary-button" onClick={onLogout}>
            Logout
          </button>
        </div>

        <p className="dashboard-intro">
          You are signed in with a dummy frontend account. These details are
          loaded from a local array in the React app.
        </p>

        <div className="details-grid">
          <div className="detail-item">
            <span>Full Name</span>
            <strong>{user.name}</strong>
          </div>
          <div className="detail-item">
            <span>Email</span>
            <strong>{user.email}</strong>
          </div>
          <div className="detail-item">
            <span>Role</span>
            <strong>{user.role}</strong>
          </div>
          <div className="detail-item">
            <span>Company</span>
            <strong>{user.company}</strong>
          </div>
          <div className="detail-item">
            <span>Location</span>
            <strong>{user.location}</strong>
          </div>
          <div className="detail-item">
            <span>Membership</span>
            <strong>{user.membership}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    const matchedUser = users.find(
      (user) => user.email === email.trim() && user.password === password
    );

    if (!matchedUser) {
      setError('Invalid email or password. Please use one of the demo users.');
      return;
    }

    setCurrentUser(matchedUser);
    setError('');
    setEmail('');
    setPassword('');
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  if (currentUser) {
    return <UserDashboard user={currentUser} onLogout={handleLogout} />;
  }

  return (
    <HomePage
      email={email}
      password={password}
      error={error}
      onEmailChange={setEmail}
      onPasswordChange={setPassword}
      onSubmit={handleSubmit}
    />
  );
}

export default App;
