import React, { useState } from "react";

export default function App() {
  return (
    <div className="p-6 grid gap-6">
      <h1 className="text-2xl font-bold">Mini Projects</h1>
      <LoginForm />
      <TodoList />
      <ContactForm />
      <SubscriptionForm />
    </div>
  );
}

// 1. Login Form
function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    if (!email) newErrors.email = "Email is required";
    if (!password) newErrors.password = "Password is required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("Login Successful");
    }
  };

  return (
    <div className="p-4 border rounded-2xl shadow">
      <h2 className="font-semibold">Login Form</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2"
        />
        {errors.email && <span className="text-red-500">{errors.email}</span>}

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2"
        />
        {errors.password && (
          <span className="text-red-500">{errors.password}</span>
        )}

        <button className="bg-blue-500 text-white p-2 rounded">
          Login
        </button>
      </form>
    </div>
  );
}

// 2. Dynamic Todo List
function TodoList() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  };

  const removeTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="p-4 border rounded-2xl shadow">
      <h2 className="font-semibold">Todo List</h2>
      <div className="flex gap-2">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="border p-2 flex-1"
          placeholder="Enter task"
        />
        <button onClick={addTask} className="bg-green-500 text-white p-2">
          Add
        </button>
      </div>

      <ul className="mt-2">
        {tasks.map((t, i) => (
          <li key={i} className="flex justify-between border-b p-1">
            {t}
            <button
              onClick={() => removeTask(i)}
              className="text-red-500"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// 3. Contact Form
function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});

  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    if (!form.name) newErrors.name = "Name is required";
    if (!form.email || !validateEmail(form.email))
      newErrors.email = "Valid email required";
    if (!form.message) newErrors.message = "Message required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("Message Sent");
    }
  };

  return (
    <div className="p-4 border rounded-2xl shadow">
      <h2 className="font-semibold">Contact Form</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border p-2"
        />
        {errors.name && <span className="text-red-500">{errors.name}</span>}

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="border p-2"
        />
        {errors.email && (
          <span className="text-red-500">{errors.email}</span>
        )}

        <textarea
          placeholder="Message"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="border p-2"
        />
        {errors.message && (
          <span className="text-red-500">{errors.message}</span>
        )}

        <button className="bg-blue-500 text-white p-2">Send</button>
      </form>
    </div>
  );
}

// 4. Subscription Form
function SubscriptionForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [agree, setAgree] = useState(false);

  return (
    <div className="p-4 border rounded-2xl shadow">
      <h2 className="font-semibold">Subscription Form</h2>
      <form className="flex flex-col gap-2">
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2"
        />
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2"
        />

        <label className="flex gap-2">
          <input
            type="checkbox"
            checked={agree}
            onChange={() => setAgree(!agree)}
          />
          Agree to terms
        </label>

        <button
          disabled={!agree}
          className={`p-2 text-white ${
            agree ? "bg-green-500" : "bg-gray-400"
          }`}
        >
          Subscribe
        </button>
      </form>
    </div>
  );
}
