const headers = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": process.env.ALLOWED_ORIGIN || "http://localhost:5173",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "POST,OPTIONS"
};

const reply = (statusCode, data) => ({
  statusCode,
  headers,
  body: JSON.stringify(data)
});

exports.handler = async (event) => {
  if (event.requestContext?.http?.method === "OPTIONS") {
    return reply(200, { success: true });
  }

  try {
    const body = JSON.parse(event.body || "{}");

    // FREE NEWSLETTER SIGNUP
    if (event.rawPath === "/newsletter" || event.path === "/newsletter") {
      const name = String(body.name || "").trim();
      const email = String(body.email || "").trim().toLowerCase();
      const phone = String(body.phone || "").trim();
      const fitnessGoal = String(body.fitnessGoal || "").trim();

      if (!name || name.length > 120) {
        return reply(400, { success: false, message: "Enter a valid name." });
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return reply(400, { success: false, message: "Enter a valid email." });
      }

      if (!/^[0-9+() -]{8,18}$/.test(phone)) {
        return reply(400, { success: false, message: "Enter a valid phone number." });
      }

      if (!fitnessGoal || fitnessGoal.length > 500) {
        return reply(400, { success: false, message: "Please enter your fitness goal." });
      }

      const supabaseUrl = process.env.SUPABASE_URL?.replace(/\/$/, "");
      const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

      if (!supabaseUrl || !supabaseKey) {
        console.error("Supabase environment configuration is missing.");
        return reply(500, { success: false, message: "Signup service is not configured." });
      }

      const saved = await fetch(
        `${supabaseUrl}/rest/v1/move_glow_newsletter`,
        {
          method: "POST",
          headers: {
            apikey: supabaseKey,
            Authorization: `Bearer ${supabaseKey}`,
            "Content-Type": "application/json",
            Prefer: "return=representation"
          },
          body: JSON.stringify({
            full_name: name,
            email,
            phone,
            fitness_goal: fitnessGoal
          })
        }
      );

      if (!saved.ok) {
        const errorText = await saved.text();
        console.error("Newsletter Supabase error:", errorText);

        if (saved.status === 409) {
          return reply(409, {
            success: false,
            message: "This email is already registered for our newsletter."
          });
        }

        return reply(502, {
          success: false,
          message: "We could not save your signup. Please try again."
        });
      }

      let emailSent = false;

      try {
        const mail = await fetch("https://api.brevo.com/v3/smtp/email", {
          method: "POST",
          headers: {
            "api-key": process.env.BREVO_API_KEY,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            sender: {
              name: "Move & Glow",
              email: process.env.BREVO_SENDER_EMAIL
            },
            to: [{ email, name }],
            subject: "Welcome to Move & Glow!",
            htmlContent: `
              <h2>Welcome to Move &amp; Glow, ${name}!</h2>
              <p>Thank you for signing up for our FREE wellness newsletter.</p>
              <p>Look forward to healthy eating ideas, fitness guidance,
              weight-management tips and helpful eBooks.</p>
              <p>Dance. Sweat. Smile. Repeat!</p>
              <p>Move &amp; Glow<br>Powered by BeeHub1 Technology</p>
            `
          })
        });

        emailSent = mail.ok;
        if (!mail.ok) console.error("Newsletter Brevo error:", await mail.text());
      } catch (mailError) {
        console.error("Newsletter email request failed:", mailError.message);
      }

      return reply(201, {
        success: true,
        message: "Newsletter signup saved successfully.",
        emailSent
      });
    }


    // FITNESS ENQUIRY
    if (event.rawPath === "/enquiry" || event.path === "/enquiry") {
      const name = String(body.name || "").trim();
      const phone = String(body.phone || "").trim();
      const email = String(body.email || "").trim().toLowerCase();
      const fitnessGoal = String(body.fitnessGoal || "").trim();

      if (!name || name.length > 120)
        return reply(400, { success: false, message: "Enter a valid name." });

      if (!/^[0-9+() -]{8,18}$/.test(phone))
        return reply(400, { success: false, message: "Enter a valid phone number." });

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        return reply(400, { success: false, message: "Enter a valid email." });

      if (!fitnessGoal || fitnessGoal.length > 200)
        return reply(400, { success: false, message: "Please enter your fitness goal." });

      const supabaseUrl = process.env.SUPABASE_URL?.replace(/\/$/, "");
      const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

      if (!supabaseUrl || !supabaseKey) {
        console.error("Enquiry Supabase configuration is missing.");
        return reply(500, { success: false, message: "Enquiry service is not configured." });
      }

      const saved = await fetch(`${supabaseUrl}/rest/v1/move_glow_enquiries`, {
        method: "POST",
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          "Content-Type": "application/json",
          Prefer: "return=representation"
        },
        body: JSON.stringify({
          full_name: name,
          phone,
          email,
          fitness_goal: fitnessGoal
        })
      });

      if (!saved.ok) {
        console.error("Enquiry Supabase error:", await saved.text());
        return reply(502, {
          success: false,
          message: "We could not save your enquiry. Please try again."
        });
      }

      let emailSent = false;

      try {
        if (process.env.BREVO_API_KEY && process.env.BREVO_SENDER_EMAIL) {
          const escapeHtml = (value) =>
            value.replace(/[&<>"']/g, (char) => ({
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;"
            })[char]);

          const mail = await fetch("https://api.brevo.com/v3/smtp/email", {
            method: "POST",
            headers: {
              "api-key": process.env.BREVO_API_KEY,
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              sender: {
                name: "Move & Glow",
                email: process.env.BREVO_SENDER_EMAIL
              },
              to: [{ email: process.env.ENQUIRY_NOTIFICATION_EMAIL || "sandraswamy109@gmail.com" }],
              replyTo: { email, name },
              subject: "New Move & Glow Fitness Enquiry",
              htmlContent: `
                <h2>New Fitness Enquiry</h2>
                <p><strong>Name:</strong> ${escapeHtml(name)}</p>
                <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
                <p><strong>Email:</strong> ${escapeHtml(email)}</p>
                <p><strong>Fitness Goal:</strong> ${escapeHtml(fitnessGoal)}</p>
                <p>Move & Glow - Powered by BeeHub1 Technology</p>
              `
            })
          });

          emailSent = mail.ok;
          if (!mail.ok) console.error("Enquiry Brevo error:", await mail.text());
        }
      } catch (mailError) {
        console.error("Enquiry email error:", mailError.message);
      }

      return reply(201, {
        success: true,
        message: "Your enquiry has been received.",
        emailSent
      });
    }
    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const plan = String(body.plan || "").trim();
    const amount = Number(body.amount);

    const prices = { Basic: 550, Glow: 1100, Transform: 1500 };

    if (!name || name.length > 120)
      return reply(400, { success: false, message: "Enter a valid name." });

    if (!/^[0-9+() -]{8,18}$/.test(phone))
      return reply(400, { success: false, message: "Enter a valid phone number." });

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return reply(400, { success: false, message: "Enter a valid email." });

    if (!prices[plan] || prices[plan] !== amount)
      return reply(400, { success: false, message: "Invalid membership selection." });

    const supabaseUrl = process.env.SUPABASE_URL.replace(/\/$/, "");
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    const saved = await fetch(
      `${supabaseUrl}/rest/v1/move_glow_registrations`,
      {
        method: "POST",
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          "Content-Type": "application/json",
          Prefer: "return=representation"
        },
        body: JSON.stringify({
          full_name: name,
          phone,
          email,
          membership_plan: plan,
          amount_inr: amount,
          payment_status: "pending_payment_verification",
          registration_status: "received"
        })
      }
    );

    if (!saved.ok) {
      console.error("Supabase error:", await saved.text());
      return reply(502, {
        success: false,
        message: "We could not save your registration. Please try again."
      });
    }

    const rows = await saved.json();
    const registration = rows[0];

    let emailSent = false;

    try {
      const mail = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          "api-key": process.env.BREVO_API_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          sender: {
            name: "Move & Glow",
            email: process.env.BREVO_SENDER_EMAIL
          },
          to: [{ email, name }],
          subject: "Move & Glow registration received",
          htmlContent: `
            <h2>Welcome to Move &amp; Glow, ${name}!</h2>
            <p>We received your ${plan} membership registration.</p>
            <p>Our customer care team will reach you shortly.</p>
            <p>Your payment is awaiting verification. This is not a payment receipt.</p>
            <p>Move &amp; Glow<br>Powered by BeeHub1 Technology</p>
          `
        })
      });

      emailSent = mail.ok;
      if (!mail.ok) console.error("Brevo error:", await mail.text());
    } catch (mailError) {
      console.error("Brevo request error:", mailError);
    }

    return reply(201, {
      success: true,
      message: "Registration saved successfully.",
      registrationId: registration.id,
      emailSent,
      paymentStatus: "pending_payment_verification"
    });

  } catch (error) {
    console.error("Registration error:", error);
    return reply(500, {
      success: false,
      message: "An unexpected error occurred."
    });
  }
};

