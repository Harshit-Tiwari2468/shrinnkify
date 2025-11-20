document.getElementById("addForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target;
  const data = Object.fromEntries(new FormData(form));

  const res = await fetch("/api/links", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (res.ok) location.reload();
  else {
    const err = await res.json();
    alert(err.error);
  }
});

document.querySelectorAll(".delete-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const code = btn.dataset.code;
    if (!confirm("Delete this link?")) return;
    const res = await fetch(`/api/links/${code}`, { method: "DELETE" });
    if (res.ok) location.reload();
    else alert("Error deleting link");
  });
});
