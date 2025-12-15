export default function inputChange(setFormData, setError) {
  return function (e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (setError) setError("");
  };
}
