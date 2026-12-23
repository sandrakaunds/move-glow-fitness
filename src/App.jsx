import { useState } from "react";
import "./App.css";

const YOUTUBE_VIDEO_ID = "N8c1XFODp9A";

const workouts = [
  { name: "Zumba Fitness", image: "01-zumba-dance.png", desc: "Dance, burn calories and enjoy every beat." },
  { name: "Bollywood Dance", image: "02-bollywood-dance.png", desc: "Fun Bollywood dance fitness sessions." },
  { name: "Strength Training", image: "03-resistance-band-training.png", desc: "Build strength using resistance bands." },
  { name: "Home Workouts", image: "04-home-squat-workout.png", desc: "Effective workouts without gym equipment." },
  { name: "Aerobics & Cardio", image: "05-stretching-cardio.png", desc: "Improve stamina and flexibility." }
];

const plans = [
  { name: "Basic", price: "₹550", duration: "/ month", features: ["Workout videos", "Basic diet plan", "Progress tracking"] },
  { name: "Glow", price: "₹1,100", duration: "/ month", popular: true, features: ["All workouts and dance classes", "Personalized diet plan", "AI trainer support", "Progress dashboard"] },
  { name: "Transform", price: "₹1,500", duration: "/ month", features: ["90-day challenge access", "Online personal coaching", "Advanced nutrition plan", "Priority support"] }
];

function Header() {
  return (
    <header className="navbar">
      <a className="brand" href="#home">
        <span className="brand-icon">✿</span>
        <span><strong>Move & Glow</strong><small>Online Dance & Fitness Academy</small></span>
      </a>
      <nav>
        <a href="#home">Home</a>
        <a href="#classes">Classes</a>
        <a href="#video">Our Video</a>
        <a href="#trainer">AI Trainer</a>
        <a href="#nutrition">Nutrition</a>
        <a href="#membership">Membership</a>
      </nav>
      <a className="nav-button" href="#register">Register Now ↗</a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <span className="eyebrow">ONLINE WELLNESS & FITNESS ACADEMY</span>
        <h1>DANCE. SWEAT.<br /><span>SMILE. REPEAT!</span></h1>
        <h2>Online Training Every Day – No Gym Required!</h2>
        <p>Dance fitness, home workouts, resistance-band exercises and guided nutrition to help you feel stronger and happier.</p>
        <div className="hero-points">
          <span>🏠 At-home workouts</span>
          <span>📅 Daily classes</span>
          <span>🔥 Body toning</span>
          <span>🌿 Diet guidance</span>
        </div>
        <div className="hero-actions">
          <a className="primary-button" href="#register">Start Your Fitness Journey →</a>
          <a className="outline-button" href="#challenge">Join 90-Day Challenge</a>
        </div>
      </div>
      <div className="hero-photo">
        <img src="/images/08-move-and-glow-hero.png" alt="Move and Glow fitness trainer" />
        <div className="photo-label">Move Today. Glow Tomorrow! 💛</div>
      </div>
    </section>
  );
}

function VideoSection() {
  return (
    <section className="section video-section" id="video">
      <span className="eyebrow">WELCOME TO MOVE & GLOW</span>
      <h2>Feel the Energy. Join the Movement!</h2>
      <p>Discover our dance, fitness and wellness academy.</p>
      <div className="video-frame">
        {YOUTUBE_VIDEO_ID ? (
          <iframe
            src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}`}
            title="Move and Glow promotional video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <div className="video-placeholder">
            <div className="play-icon">▶</div>
            <h3>Your Move & Glow Promotional Video</h3>
            <p>Your YouTube video will appear here.</p>
            <small>Add your YouTube video ID in App.jsx when ready.</small>
          </div>
        )}
      </div>
    </section>
  );
}

function Workouts() {
  return (
    <section className="section" id="classes">
      <span className="eyebrow">FIND YOUR FAVOURITE ACTIVITY</span>
      <h2>Choose Your Workout</h2>
      <div className="workout-grid">
        {workouts.map((workout) => (
          <article className="workout-card" key={workout.name}>
            <img src={`/images/${workout.image}`} alt={workout.name} />
            <div className="card-content">
              <h3>{workout.name}</h3>
              <p>{workout.desc}</p>
              <a href="#register">Explore Class →</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function AITrainer() {
  return (
    <section className="feature-section" id="trainer">
      <div className="feature-image">
        <img src="/images/06-ai-talking-trainer.png" alt="AI Talking Fitness Trainer" />
      </div>
      <div className="feature-copy">
        <span className="eyebrow">YOUR PERSONAL FITNESS COMPANION</span>
        <h2>Meet Your AI Talking Trainer</h2>
        <p>Your intelligent workout companion helps guide your exercises.</p>
        <ul>
          <li>✓ Demonstrates exercises</li>
          <li>✓ Counts repetitions</li>
          <li>✓ Repeats the workout beat</li>
          <li>✓ Announces rest intervals</li>
          <li>✓ Motivates your fitness journey</li>
        </ul>
        <a href="#register" className="primary-button">Meet Your Trainer →</a>
      </div>
    </section>
  );
}

function Challenge() {
  return (
    <section className="challenge-section" id="challenge">
      <img src="/images/07-transformation-progress.png" alt="Fitness transformation progress" />
      <div>
        <span className="eyebrow">YOUR NEXT 90 DAYS START HERE</span>
        <h2>90-Day Transformation Challenge</h2>
        <p>Build strength, improve stamina, work towards body toning and develop healthier habits.</p>
        <ul>
          <li>✓ Personalized workout schedule</li>
          <li>✓ Diet and nutrition guidance</li>
          <li>✓ Progress monitoring</li>
          <li>✓ Exercise and recovery sessions</li>
        </ul>
        <a href="#membership" className="primary-button">Join the Challenge →</a>
      </div>
    </section>
  );
}

function Nutrition() {
  return (
    <section className="feature-section nutrition" id="nutrition">
      <div className="feature-image">
        <img src="/images/09-diet-and-nutrition.png" alt="Healthy nutrition meal" />
      </div>
      <div className="feature-copy">
        <span className="eyebrow">EAT WELL. FEEL WELL.</span>
        <h2>Personalized Diet & Nutrition</h2>
        <p>Practical meal guidance to complement your fitness routine.</p>
        <ul>
          <li>✓ Weight management plans</li>
          <li>✓ Body toning nutrition</li>
          <li>✓ Indian vegetarian options</li>
          <li>✓ Non-vegetarian options</li>
          <li>✓ Daily meal guidance</li>
        </ul>
        <a href="#register" className="primary-button">Explore Nutrition Plans →</a>
      </div>
    </section>
  );
}

function Membership() {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    email: ""
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [registrationComplete, setRegistrationComplete] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const apiUrl = import.meta.env.VITE_API_BASE_URL;

    if (!apiUrl) {
      setMessage("Registration service is not connected yet. Please try again shortly.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${apiUrl}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...customer,
          plan: selectedPlan.name,
          amount: selectedPlan.amount,
          currency: "INR"
        })
      });

      const result = await response.json();

      if (!response.ok || result.success !== true) {
        throw new Error(result.message || "Registration could not be completed.");
      }

      setRegistrationComplete(true);

    } catch (error) {
      setMessage(error.message || "Unable to submit registration. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function closePopup() {
    setSelectedPlan(null);
    setRegistrationComplete(false);
    setMessage("");
    setCustomer({ name: "", phone: "", email: "" });
  }

  return (
    <section className="section membership" id="membership">
      <span className="eyebrow">FIND YOUR FITNESS PLAN</span>
      <h2>Choose Your Membership</h2>

      <div className="membership-grid">
        {plans.map((plan) => (
          <article
            className={`plan-card ${plan.popular ? "popular" : ""}`}
            key={plan.name}
          >
            {plan.popular && (
              <span className="popular-label">MOST POPULAR</span>
            )}

            <h3>{plan.name}</h3>

            <div className="price">
              {plan.price}<small>{plan.duration}</small>
            </div>

            <ul>
              {plan.features.map((item) => (
                <li key={item}>✓ {item}</li>
              ))}
            </ul>

            <button
              type="button"
              className="primary-button"
              onClick={() => {
                setSelectedPlan({
                  name: plan.name,
                  amount: Number(plan.price.replace(/[^\d]/g, ""))
                });
                setCustomer({ name: "", phone: "", email: "" });
                setMessage("");
                setRegistrationComplete(false);
              }}
            >
              Choose {plan.name}
            </button>
          </article>
        ))}
      </div>

      <p className="disclaimer">
        Programme details and membership benefits will be confirmed during registration.
      </p>

      {selectedPlan && (
        <div
          className="membership-modal-overlay"
          onClick={closePopup}
        >
          <div
            className="membership-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="membership-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Close"
              onClick={closePopup}
            >
              ×
            </button>

            {!registrationComplete ? (
              <>
                <h2 id="membership-modal-title">Join Move & Glow!</h2>

                <h3>{selectedPlan.name} Membership</h3>

                <div className="modal-price">
                  ₹{selectedPlan.amount.toLocaleString("en-IN")} / month
                </div>

                <p>Scan the QR code to make your membership payment.</p>

                <img
                  className="payment-qr"
                  src="/images/qr-codes/qr-codes.jpeg"
                  alt="Move and Glow payment QR code"
                />

                <form onSubmit={handleSubmit}>
                  <label>
                    Full Name
                    <input
                      required
                      value={customer.name}
                      onChange={(e) =>
                        setCustomer({ ...customer, name: e.target.value })
                      }
                      placeholder="Enter your full name"
                    />
                  </label>

                  <label>
                    Phone Number
                    <input
                      required
                      type="tel"
                      pattern="[0-9+() -]{8,18}"
                      value={customer.phone}
                      onChange={(e) =>
                        setCustomer({ ...customer, phone: e.target.value })
                      }
                      placeholder="Enter your phone number"
                    />
                  </label>

                  <label>
                    Email Address
                    <input
                      required
                      type="email"
                      value={customer.email}
                      onChange={(e) =>
                        setCustomer({ ...customer, email: e.target.value })
                      }
                      placeholder="Enter your email address"
                    />
                  </label>

                  <button
                    className="primary-button"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? "Submitting..." : "Submit Registration →"}
                  </button>
                </form>

                {message && (
                  <p className="registration-error" role="alert">
                    {message}
                  </p>
                )}

                <small>
                  Payment is subject to manual verification by Move & Glow.
                </small>
              </>
            ) : (
              <div className="registration-thank-you">
                <div className="thank-you-icon">✓</div>

                <h2 id="membership-modal-title">
                  Thank You for Choosing Us!
                </h2>

                <p>
                  Thank you for choosing Move & Glow!
                </p>

                <p>
                  Our customer care team will reach you shortly.
                </p>

                <p>
                  Please check your email for further details.
                </p>

                <p>
                  Feel free to chat with us on WhatsApp.
                </p>

                <a
                  className="primary-button whatsapp-button"
                  href="https://wa.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat with us on WhatsApp
                </a>

                <button
                  type="button"
                  className="close-thank-you"
                  onClick={closePopup}
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
function Registration() {
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    fitnessGoal: ""
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showThankYou, setShowThankYou] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const apiUrl = import.meta.env.VITE_API_BASE_URL;

      if (!apiUrl) {
        throw new Error("Signup service is not connected yet.");
      }

      const response = await fetch(`${apiUrl}/newsletter`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(customer)
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to submit. Please try again.");
      }

      setShowThankYou(true);
      setCustomer({ name: "", email: "", phone: "", fitnessGoal: "" });
    } catch (error) {
      setMessage(error.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="registration-section" id="register">
      <div>
        <span className="eyebrow">YOUR FITNESS JOURNEY BEGINS HERE</span>
        <h2>Get Fit. Feel Good. Glow!</h2>
        <p>
          Sign up for our FREE e-newsletter and receive free eBooks,
          weight-loss tips and healthy lifestyle guidance.
        </p>
        <img src="/images/01-zumba-dance.png" alt="Move and Glow dance fitness" />
      </div>

      <form className="registration-form" onSubmit={handleSubmit}>
        <h3>Sign Up for Our FREE Newsletter</h3>

        <label>
          Full Name
          <input required value={customer.name}
            onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
            placeholder="Enter your full name" />
        </label>

        <label>
          Email Address
          <input required type="email" value={customer.email}
            onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
            placeholder="Enter your email address" />
        </label>

        <label>
          Mobile Number
          <input required type="tel" pattern="[0-9+() -]{8,18}"
            value={customer.phone}
            onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
            placeholder="Enter your mobile number" />
        </label>

        <label>
          Future Fitness Goal
          <select required value={customer.fitnessGoal}
            onChange={(e) => setCustomer({ ...customer, fitnessGoal: e.target.value })}>
            <option value="" disabled>Select your future fitness goal</option>
            <option value="Weight management">Weight management</option>
            <option value="Body toning and strength">Body toning and strength</option>
            <option value="Dance fitness">Dance fitness</option>
            <option value="General fitness">General fitness</option>
            <option value="Flexibility and stamina">Flexibility and stamina</option>
          </select>
        </label>

        <button className="primary-button" type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Registration →"}
        </button>

        {message && <p className="registration-error" role="alert">{message}</p>}

        <small>
          FREE e-newsletters, eBooks and fitness tips. No membership required.
        </small>
      </form>

      {showThankYou && (
        <div className="membership-modal-overlay"
          onClick={() => setShowThankYou(false)}>
          <div className="membership-modal" role="dialog" aria-modal="true"
            onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close"
              onClick={() => setShowThankYou(false)} aria-label="Close">×</button>

            <div className="registration-thank-you">
              <div className="thank-you-icon">✓</div>
              <h2>Thank You for Signing Up!</h2>
              <p>
                You will receive a FREE e-newsletter and eBook with
                helpful weight-loss tips and fitness guidance.
              </p>
              <p>Please check your email for your free resources.</p>
              <button type="button" className="close-thank-you"
                onClick={() => setShowThankYou(false)}>
                Great! Thank You
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <h2>🌻 Move & Glow</h2>
        <p>Dance. Sweat. Smile. Repeat!</p>
      </div>
      <div><strong>Explore</strong><a href="#classes">Classes</a><a href="#trainer">AI Trainer</a><a href="#challenge">Challenge</a></div>
      <div><strong>Wellness</strong><a href="#nutrition">Nutrition</a><a href="#membership">Membership</a><a href="#register">Register</a></div>
      <div className="footer-company">
  <strong>Powered by</strong>
  <h3>
    <a href="https://beehub1technology.netlify.app/" target="_blank" rel="noopener noreferrer">
      BeeHub1 Technology
    </a>
  </h3>
  <p>Move Today. Glow Tomorrow. 💛</p>
  <div className="footer-socials">
    <a href="https://www.facebook.com/profile.php?id=61597520800209"
       target="_blank" rel="noopener noreferrer" aria-label="Facebook">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.5v3h2.6v8z"/></svg>
    </a>
    <a href="https://www.instagram.com/sandraswamy20252026/"
       target="_blank" rel="noopener noreferrer" aria-label="Instagram">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
    </a>
  </div>
</div>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
            <EnquiryForm />
        <VideoSection />
        <Workouts />
        <AITrainer />
        <Challenge />
        <Nutrition />
        <Membership />
        <Registration />
      </main>
      <Footer />
      <a
        className="floating-whatsapp"
        href="https://wa.me/919765243706?text=Hello%20Move%20%26%20Glow!%20I%20would%20like%20to%20know%20more%20about%20your%20fitness%20programmes."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Move and Glow on WhatsApp"
      >
        <span>☏</span>
        <span>Chat with Us</span>
      </a>
    </>
  );
}

export default App;













function EnquiryForm() {
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    email: "",
    fitnessGoal: ""
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const apiUrl = (import.meta.env.VITE_API_BASE_URL || "https://6fiq0r0uo5.execute-api.ap-south-1.amazonaws.com").replace(/\/$/, "");

      const response = await fetch(`${apiUrl}/enquiry`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(customer)
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to submit. Please try again.");
      }

      setSuccess(true);
      setCustomer({
        name: "",
        phone: "",
        email: "",
        fitnessGoal: ""
      });
    } catch (error) {
      setMessage(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="enquiry-section" id="enquiry">
      <div className="enquiry-intro">
        <span className="eyebrow">LET'S BEGIN YOUR FITNESS JOURNEY</span>
        <h2>Get in Touch with Move & Glow!</h2>
        <p>
          Tell us about your fitness goals. Our team will contact you
          with information about our online fitness programmes.
        </p>
      </div>

      <div className="enquiry-card">
        {success ? (
          <div className="registration-thank-you">
            <div className="thank-you-icon">✓</div>
            <h2>Thank You!</h2>
            <p>Your enquiry has been submitted successfully.</p>
            <p>Our team will contact you shortly.</p>
            <button
              className="primary-button"
              onClick={() => setSuccess(false)}
            >
              Submit Another Enquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <h3>Fitness Enquiry Form</h3>

            <label>
              Full Name
              <input
                type="text"
                value={customer.name}
                onChange={e => setCustomer({...customer, name: e.target.value})}
                placeholder="Enter your full name"
                required
              />
            </label>

            <label>
              Mobile Number
              <input
                type="tel"
                value={customer.phone}
                onChange={e => setCustomer({...customer, phone: e.target.value})}
                placeholder="Enter your mobile number"
                required
              />
            </label>

            <label>
              Email Address
              <input
                type="email"
                value={customer.email}
                onChange={e => setCustomer({...customer, email: e.target.value})}
                placeholder="Enter your email address"
                required
              />
            </label>

            <label>
              Fitness Goal
              <select
                value={customer.fitnessGoal}
                onChange={e => setCustomer({...customer, fitnessGoal: e.target.value})}
                required
              >
                <option value="">Select your fitness goal</option>
                <option value="Weight management">Weight management</option>
                <option value="Body toning and strength">Body toning and strength</option>
                <option value="Dance fitness">Dance fitness</option>
                <option value="General fitness">General fitness</option>
                <option value="Flexibility and stamina">Flexibility and stamina</option>
              </select>
            </label>

            <button className="primary-button" type="submit" disabled={loading}>
              {loading ? "Submitting..." : "Submit Enquiry →"}
            </button>

            {message && <p className="registration-error">{message}</p>}
          </form>
        )}
      </div>
    </section>
  );
}


