import { useEffect, useState } from "react";

const API_URL = "http://localhost:3000/api";

function IncomingRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  // load the owner's incoming requests when the page opens
  useEffect(() => {
    fetch(`${API_URL}/requests/incoming`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Could not load requests");
        return data;
      })
      .then((data) => setRequests(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [token]);

  // accept or reject one request, then update it on the page
  const updateStatus = async (id, status) => {
    setError("");
    try {
      const res = await fetch(`${API_URL}/requests/${id}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Could not update request");

      setRequests((prev) =>
        prev.map((request) =>
          request._id === id ? { ...request, status: data.status } : request
        )
      );
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return (
      <main className="page">
        <h2>Incoming viewing requests</h2>
        <p>Loading...</p>
      </main>
    );
  }

  return (
    <main className="page">
      <h2>Incoming viewing requests</h2>

      {error && <p className="error">{error}</p>}

      {requests.length === 0 ? (
        <p>No one has requested a viewing of your listings yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Listing</th>
              <th>Student</th>
              <th>Preferred date</th>
              <th>Message</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((request) => (
              <tr key={request._id}>
                <td>{request.listing?.title}</td>
                <td>
                  {request.student?.name}
                  <br />
                  <small>{request.student?.email}</small>
                </td>
                <td>{new Date(request.preferredDate).toLocaleDateString()}</td>
                <td>{request.message || "-"}</td>
                <td>{request.status}</td>
                <td>
                  {request.status === "pending" ? (
                    <>
                      <button onClick={() => updateStatus(request._id, "accepted")}>
                        Accept
                      </button>{" "}
                      <button onClick={() => updateStatus(request._id, "rejected")}>
                        Reject
                      </button>
                    </>
                  ) : (
                    "Answered"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}

export default IncomingRequests;