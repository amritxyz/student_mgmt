import { Formik, Form, Field, ErrorMessage } from "formik";
import { toast, ToastContainer } from "react-toastify";
import * as Yup from "yup";

export default function Signup() {
  const initial_values = {
    user_name: "",
    role: "student",
    email: "",
    password: "",
  };

  const validation_schema = Yup.object({
    user_name: Yup.string()
      .required("Full name is required"),
    role: Yup.string()
      .required("Please select a role"),

    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),

    password: Yup.string()
      .required("Password is required")
      .min(6, "Password must be 6 characters long")
  });

  async function handle_submit(values) {
    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(values)
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Registration successful.");
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error("Server error");
    }
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8 border border-slate-200">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">Sign Up</h1>
        <p className="text-slate-500 text-sm mb-6">Create your account</p>

        <Formik
          initialValues={initial_values}
          validationSchema={validation_schema}
          onSubmit={handle_submit}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-5">
              {/* Name field */}
              <div>
                <label htmlFor="user_name" className="block text-sm font-medium text-slate-700 mb-2">
                  Full Name
                </label>
                <Field
                  type="text"
                  id="user_name"
                  name="user_name"
                  placeholder="John Doe"
                  className="w-full px-4 py-2 border border-slate-300 rounded-md text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent transition"
                />
                <ErrorMessage name="user_name" component="div" className="text-red-500 text-xs mt-1" />
              </div>

              {/* Role field */}
              <div>
                <label htmlFor="role" className="block text-sm font-medium text-slate-700 mb-2">
                  I am a
                </label>
                <Field
                  as="select"
                  id="role"
                  name="role"
                  className="w-full px-4 py-2 border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent transition"
                >
                  <option value="student">Student</option>
                  <option value="teacher">Teacher</option>
                </Field>
                <ErrorMessage name="role" component="div" className="text-red-500 text-xs mt-1" />
              </div>

              {/* Email field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                  Email
                </label>
                <Field
                  type="email"
                  id="email"
                  name="email"
                  placeholder="you@example.com"
                  className="w-full px-4 py-2 border border-slate-300 rounded-md text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent transition"
                />
                <ErrorMessage name="email" component="div" className="text-red-500 text-xs mt-1" />
              </div>

              {/* Password field */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">
                  Password
                </label>
                <Field
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Enter password"
                  className="w-full px-4 py-2 border border-slate-300 rounded-md text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent transition"
                />
                <ErrorMessage name="password" component="div" className="text-red-500 text-xs mt-1" />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-slate-800 hover:bg-slate-700 text-white font-medium py-2 px-4 rounded-md transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Creating account..." : "Sign Up"}
              </button>
            </Form>
          )}
        </Formik>

        {/* Login link */}
        <p className="text-slate-600 text-sm text-center mt-6">
          Already have an account?{" "}
          <a href="/login" className="text-slate-800 font-medium hover:underline">
            Login
          </a>
        </p>
      </div>
      <ToastContainer />
    </div>
  );
}
