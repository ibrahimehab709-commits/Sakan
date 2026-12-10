import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_URL, getToken } from "../api.js";

function MyRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Judy: load the student's own viewing requests when the page opens
  useEffect(() => {
    fetch(`${API_URL}/requests/mine`, {
      headers: { Authorization: `Bearer ${getToken()}` },
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Could not load requests");
        setRequests(data);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // how many requests are still waiting for the owner
  const pendingCount = requests.filter((request) => request.status === "pending").length;

  return (
    <main className="page">
      <h2>My viewing requests</h2>
      {error && <p className="error">{error}</p>}
      {loading && <p>Loading...</p>}

      {!loading && requests.length === 0 && (
        <p>
          You have not requested any viewings yet. <Link to="/listings">Browse listings</Link>
        </p>
      )}

      {requests.length > 0 && (
        <>
          <p>
            {requests.length} request(s), {pendingCount} waiting for the owner's answer
          </p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Listing</th>
                  <th>Preferred date</th>
                  <th>Message</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((request) => (
                  <tr key={request._id}>
                    <td>
                      {request.listing ? (
                        <Link to={`/listings/${request.listing._id}`}>{request.listing.title}</Link>
                      ) : (
                        "Listing removed"
                      )}
                    </td>
                    <td>{new Date(request.preferredDate).toLocaleDateString()}</td>
                    <td>{request.message || "-"}</td>
                    <td className={`status ${request.status}`}>{request.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </main>
  );
}

export default MyRequests;
