export const getUsers = async () => {
  const res = await fetch("http://localhost:5000/api/users");
  if (!res.ok) throw new Error("Failed to fetch users");
  return res.json();
};