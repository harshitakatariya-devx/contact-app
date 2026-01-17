"use client";

export default function ScrollButton() {
  const handleScroll = () => {
    document.getElementById("create-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <button
      onClick={handleScroll}
      className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition"
    >
      + Add Contact
    </button>
  );
}
