"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter } from "next/navigation";
import CreateProposalForm from "./components/proposals/CreateProposalForm";
import ProposalsListView from "./components/proposals/ProposalsListView";
import QueryRunner from "./components/QueryRunner";
import { useInitialTab } from "./components/AdminTabs";

function getSubmissionStatusClasses(status) {
  const map = {
    pending: "bg-loud-soft text-loud border border-loud-border",
    in_review: "bg-accent-2 text-ink-main border border-line-strong",
    quoted: "bg-status-ok/15 text-status-ok border border-status-ok/30",
    accepted: "bg-status-ok/15 text-status-ok border border-status-ok/30",
    rejected: "bg-status-err-bg text-status-err border border-status-err/30",
  };
  return map[status] || "bg-recessed text-ink-secondary border border-line-strong";
}

function AdminDashboardContent() {
  const router = useRouter();
  const initialTab = useInitialTab();
  const [activeTab, setActiveTab] = useState(initialTab);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ userid: "", password: "" });

  const [submissions, setSubmissions] = useState([]);
  const [submissionsLoading, setSubmissionsLoading] = useState(true);
  const [submissionsError, setSubmissionsError] = useState("");
  const [submissionFilters, setSubmissionFilters] = useState({
    startDate: "",
    endDate: "",
    status: "",
    searchTerm: "",
  });
  const [currentSubmission, setCurrentSubmission] = useState(null);
  const [showSubmissionDetails, setShowSubmissionDetails] = useState(false);
  const [submissionPage, setSubmissionPage] = useState(1);
  const [totalSubmissions, setTotalSubmissions] = useState(0);
  const submissionsPerPage = 10;

  const [dbConfigured, setDbConfigured] = useState(true);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("adminLoggedIn") === "true";
    if (!isLoggedIn) {
      router.push("/admin/login");
      return;
    }

    fetchUsers();
    fetchSubmissions();
  }, [router]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/admin/users");
      const data = await response.json();

      if (response.ok) {
        setUsers(data.users);
      } else {
        setError(data.message || "Failed to fetch users");
      }
    } catch (err) {
      setError("An error occurred while fetching users");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchSubmissions = async () => {
    try {
      setSubmissionsLoading(true);

      const queryParams = new URLSearchParams();
      queryParams.append("page", submissionPage);
      queryParams.append("limit", submissionsPerPage);

      if (submissionFilters.startDate) {
        queryParams.append("startDate", submissionFilters.startDate);
      }

      if (submissionFilters.endDate) {
        queryParams.append("endDate", submissionFilters.endDate);
      }

      if (submissionFilters.status) {
        queryParams.append("status", submissionFilters.status);
      }

      if (submissionFilters.searchTerm) {
        queryParams.append("search", submissionFilters.searchTerm);
      }

      const response = await fetch(
        `/api/admin/estimate-submissions?${queryParams.toString()}`
      );
      const data = await response.json();

      if (response.ok) {
        setSubmissions(data.data || []);
        setTotalSubmissions(data.pagination?.total || 0);
        setDbConfigured(true);
      } else {
        if (
          data.message?.includes("Database table not found") ||
          data.error?.sqlMessage?.includes("doesn't exist")
        ) {
          setDbConfigured(false);
        }
        setSubmissionsError(data.message || "Failed to fetch submissions");
      }
    } catch (err) {
      console.error("Error fetching submissions:", err);
      setSubmissionsError(
        "An error occurred while fetching submissions. Check console for details."
      );
      setDbConfigured(false);
    } finally {
      setSubmissionsLoading(false);
    }
  };

  const viewSubmissionDetails = async (id) => {
    try {
      setSubmissionsLoading(true);
      const response = await fetch(`/api/admin/estimate-submissions/${id}`);
      const data = await response.json();

      if (response.ok) {
        setCurrentSubmission(data.data);
        setShowSubmissionDetails(true);
      } else {
        setSubmissionsError(
          data.message || "Failed to fetch submission details"
        );
      }
    } catch (err) {
      setSubmissionsError(
        "An error occurred while fetching submission details"
      );
      console.error(err);
    } finally {
      setSubmissionsLoading(false);
    }
  };

  const updateSubmissionStatus = async (id, status) => {
    try {
      const response = await fetch(`/api/admin/estimate-submissions/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (response.ok) {
        if (currentSubmission && currentSubmission.submission_id === id) {
          setCurrentSubmission({
            ...currentSubmission,
            status: status,
          });
        }

        fetchSubmissions();
      } else {
        setSubmissionsError(
          data.message || "Failed to update submission status"
        );
      }
    } catch (err) {
      setSubmissionsError("An error occurred");
      console.error(err);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setSubmissionFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const applyFilters = (e) => {
    e.preventDefault();
    setSubmissionPage(1);
    fetchSubmissions();
  };

  const resetFilters = () => {
    setSubmissionFilters({
      startDate: "",
      endDate: "",
      status: "",
      searchTerm: "",
    });
    setSubmissionPage(1);
    fetchSubmissions();
  };

  const handlePageChange = (newPage) => {
    setSubmissionPage(newPage);
    fetchSubmissions();
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } catch {}
    localStorage.removeItem("adminLoggedIn");
    router.push("/admin/login");
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/admin/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setFormData({ userid: "", password: "" });
        fetchUsers();
      } else {
        setError(data.message || "Failed to create user");
      }
    } catch (err) {
      setError("An error occurred");
      console.error(err);
    }
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`/api/admin/users/${editingUser.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setEditingUser(null);
        setFormData({ userid: "", password: "" });
        fetchUsers();
      } else {
        setError(data.message || "Failed to update user");
      }
    } catch (err) {
      setError("An error occurred");
      console.error(err);
    }
  };

  const handleDeleteUser = async (id) => {
    if (!confirm("Are you sure you want to delete this user?")) return;

    try {
      const response = await fetch(`/api/admin/users/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (response.ok) {
        fetchUsers();
      } else {
        setError(data.message || "Failed to delete user");
      }
    } catch (err) {
      setError("An error occurred");
      console.error(err);
    }
  };

  const startEditing = (user) => {
    setEditingUser(user);
    setFormData({ userid: user.userid, password: "" });
  };

  const cancelEditing = () => {
    setEditingUser(null);
    setFormData({ userid: "", password: "" });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    router.push(`/admin?tab=${tab}`);
  };

  const inputBase =
    "w-full px-3.5 py-2.5 rounded-lg bg-recessed border border-line-strong text-ink-main placeholder:text-ink-muted text-sm focus:outline-none focus:border-loud transition-colors";

  const tabs = [
    { id: "users", label: "👥 Users" },
    { id: "proposals", label: "📋 Proposals" },
    { id: "create-proposal", label: "➕ Create Proposal" },
    { id: "submissions", label: "📝 Estimate Submissions" },
    { id: "query-runner", label: "🔧 Query Runner" },
  ];

  return (
    <div className="min-h-screen bg-main text-ink-main">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-line">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-ink-main">
              Admin Dashboard
            </h1>
            <p className="text-sm text-ink-muted mt-1">
              Manage users, proposals, estimate requests, and database tools
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="self-start sm:self-auto px-5 py-2 rounded-full bg-main-alt hover:bg-accent-2 text-ink-main border border-line-strong text-sm font-medium transition-colors"
          >
            Logout
          </button>
        </div>

        {error && (
          <div className="px-4 py-3 rounded-xl bg-status-err-bg border border-status-err/40 text-status-err text-sm font-medium">
            {error}
          </div>
        )}

        <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-main-alt border border-line">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? "bg-loud text-loud-ink font-semibold"
                    : "text-ink-secondary hover:bg-accent-2 hover:text-ink-main"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === "users" && (
          <div className="bg-accent border border-line rounded-2xl p-6 sm:p-8 shadow-soft space-y-6">
            <h2 className="text-xl font-semibold text-ink-main pb-3 border-b border-line">
              Manage Users
            </h2>

            <form
              onSubmit={editingUser ? handleUpdateUser : handleCreateUser}
              className="bg-main-alt border border-line rounded-xl p-6 space-y-5"
            >
              <h3 className="text-base font-semibold text-ink-main">
                {editingUser ? "Edit User" : "Add New User"}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="userid"
                    className="block text-sm font-medium text-ink-secondary mb-1.5"
                  >
                    Username
                  </label>
                  <input
                    type="text"
                    id="userid"
                    name="userid"
                    value={formData.userid}
                    onChange={handleChange}
                    required
                    className={inputBase}
                  />
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-ink-secondary mb-1.5"
                  >
                    Password {editingUser && "(leave blank to keep current)"}
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required={!editingUser}
                    className={inputBase}
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-loud hover:bg-loud-hover text-loud-ink text-sm font-semibold transition-colors"
                >
                  {editingUser ? "Update User" : "Add User"}
                </button>

                {editingUser && (
                  <button
                    type="button"
                    onClick={cancelEditing}
                    className="px-6 py-2.5 rounded-full bg-accent hover:bg-accent-2 text-ink-main border border-line-strong text-sm font-medium transition-colors"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="space-y-3">
              <h3 className="text-base font-semibold text-ink-main">
                Users List
              </h3>
              {loading ? (
                <p className="text-sm text-ink-muted py-6 text-center">
                  Loading users...
                </p>
              ) : users.length === 0 ? (
                <p className="text-sm text-ink-muted py-6 text-center bg-main-alt rounded-xl border border-line">
                  No users found.
                </p>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-line bg-main-alt">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="bg-recessed border-b border-line">
                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted">
                          ID
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted">
                          Username
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                      {users.map((user) => (
                        <tr
                          key={user.id}
                          className="hover:bg-accent-2/40 transition-colors"
                        >
                          <td className="px-4 py-3 text-ink-muted font-mono">
                            {user.id}
                          </td>
                          <td className="px-4 py-3 text-ink-main font-medium">
                            {user.userid}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex flex-wrap gap-2">
                              <button
                                onClick={() => startEditing(user)}
                                className="px-3.5 py-1 rounded-full bg-accent hover:bg-accent-2 text-ink-main border border-line-strong text-xs font-medium transition-colors"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDeleteUser(user.id)}
                                className="px-3.5 py-1 rounded-full bg-status-err-bg hover:bg-status-err text-status-err hover:text-white border border-status-err/30 text-xs font-medium transition-colors"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "proposals" && <ProposalsListView />}

        {activeTab === "create-proposal" && (
          <CreateProposalForm
            onSuccess={(proposalId) => {
              handleTabChange("proposals");
            }}
          />
        )}

        {activeTab === "submissions" && (
          <div className="bg-accent border border-line rounded-2xl p-6 sm:p-8 shadow-soft space-y-6">
            <h2 className="text-xl font-semibold text-ink-main pb-3 border-b border-line">
              Estimate Submissions
            </h2>

            {!dbConfigured ? (
              <div className="p-6 rounded-xl bg-loud-soft border border-loud-border space-y-3">
                <h3 className="text-base font-semibold text-loud">
                  Database Setup Required
                </h3>
                <p className="text-sm text-ink-secondary">
                  The estimate submissions database tables don&apos;t appear to
                  be set up correctly.
                </p>
                <p className="text-sm text-ink-secondary">
                  Please run the database setup script to create the necessary
                  tables:
                </p>
                <pre className="p-3.5 rounded-lg bg-recessed border border-line font-mono text-xs text-ink-main overflow-x-auto whitespace-pre-wrap break-all">
                  mysql -u root -p -e &quot;source app/lib/db-schema.sql&quot;
                </pre>
                <p className="text-sm text-ink-secondary">
                  Then run the admin views script:
                </p>
                <pre className="p-3.5 rounded-lg bg-recessed border border-line font-mono text-xs text-ink-main overflow-x-auto whitespace-pre-wrap break-all">
                  mysql -u root -p -e &quot;source app/lib/admin-view.sql&quot;
                </pre>
                <button
                  className="mt-2 px-6 py-2.5 rounded-full bg-loud hover:bg-loud-hover text-loud-ink text-sm font-semibold transition-colors"
                  onClick={fetchSubmissions}
                >
                  Retry
                </button>
              </div>
            ) : (
              <>
                {submissionsError && (
                  <div className="px-4 py-3 rounded-xl bg-status-err-bg border border-status-err/40 text-status-err text-sm font-medium">
                    {submissionsError}
                  </div>
                )}

                <form
                  onSubmit={applyFilters}
                  className="bg-main-alt border border-line rounded-xl p-6 space-y-5"
                >
                  <h3 className="text-base font-semibold text-ink-main">
                    Filter Submissions
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <label
                        htmlFor="startDate"
                        className="block text-sm font-medium text-ink-secondary mb-1.5"
                      >
                        Start Date
                      </label>
                      <input
                        type="date"
                        id="startDate"
                        name="startDate"
                        value={submissionFilters.startDate}
                        onChange={handleFilterChange}
                        className={inputBase}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="endDate"
                        className="block text-sm font-medium text-ink-secondary mb-1.5"
                      >
                        End Date
                      </label>
                      <input
                        type="date"
                        id="endDate"
                        name="endDate"
                        value={submissionFilters.endDate}
                        onChange={handleFilterChange}
                        className={inputBase}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="status"
                        className="block text-sm font-medium text-ink-secondary mb-1.5"
                      >
                        Status
                      </label>
                      <select
                        id="status"
                        name="status"
                        value={submissionFilters.status}
                        onChange={handleFilterChange}
                        className={inputBase}
                      >
                        <option value="">All Statuses</option>
                        <option value="pending">Pending</option>
                        <option value="in_review">In Review</option>
                        <option value="quoted">Quoted</option>
                        <option value="accepted">Accepted</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="searchTerm"
                        className="block text-sm font-medium text-ink-secondary mb-1.5"
                      >
                        Search (Name, Email, Business)
                      </label>
                      <input
                        type="text"
                        id="searchTerm"
                        name="searchTerm"
                        value={submissionFilters.searchTerm}
                        onChange={handleFilterChange}
                        placeholder="Search submissions..."
                        className={inputBase}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-full bg-loud hover:bg-loud-hover text-loud-ink text-sm font-semibold transition-colors"
                    >
                      Apply Filters
                    </button>
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="px-6 py-2.5 rounded-full bg-accent hover:bg-accent-2 text-ink-main border border-line-strong text-sm font-medium transition-colors"
                    >
                      Reset Filters
                    </button>
                  </div>
                </form>

                <div className="space-y-4">
                  <h3 className="text-base font-semibold text-ink-main">
                    Submissions ({totalSubmissions} total)
                  </h3>

                  {submissionsLoading && submissions.length === 0 ? (
                    <p className="text-sm text-ink-muted py-10 text-center bg-main-alt rounded-xl border border-line">
                      Loading submissions...
                    </p>
                  ) : submissions.length === 0 ? (
                    <p className="text-sm text-ink-muted py-10 text-center bg-main-alt rounded-xl border border-line">
                      No submissions found
                    </p>
                  ) : (
                    <>
                      <div className="overflow-x-auto rounded-xl border border-line bg-main-alt">
                        <table className="w-full border-collapse text-sm">
                          <thead>
                            <tr className="bg-recessed border-b border-line">
                              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted whitespace-nowrap">
                                Name
                              </th>
                              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted whitespace-nowrap">
                                Business
                              </th>
                              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted whitespace-nowrap">
                                Email
                              </th>
                              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted whitespace-nowrap">
                                Phone
                              </th>
                              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted whitespace-nowrap">
                                Date
                              </th>
                              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted whitespace-nowrap">
                                Status
                              </th>
                              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted whitespace-nowrap">
                                Actions
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-line">
                            {submissions.map((submission) => (
                              <tr
                                key={submission.id}
                                className="hover:bg-accent-2/40 transition-colors"
                              >
                                <td className="px-4 py-3 font-medium text-ink-main whitespace-nowrap">
                                  {submission.name}
                                </td>
                                <td className="px-4 py-3 text-ink-secondary whitespace-nowrap">
                                  {submission.business_name || "N/A"}
                                </td>
                                <td className="px-4 py-3 text-ink-secondary whitespace-nowrap">
                                  {submission.email}
                                </td>
                                <td className="px-4 py-3 text-ink-secondary whitespace-nowrap">
                                  {submission.phone}
                                </td>
                                <td className="px-4 py-3 text-ink-muted whitespace-nowrap">
                                  {formatDate(submission.submitted_at)}
                                </td>
                                <td className="px-4 py-3 whitespace-nowrap">
                                  <span
                                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium capitalize ${getSubmissionStatusClasses(
                                      submission.status
                                    )}`}
                                  >
                                    {submission.status.replace("_", " ")}
                                  </span>
                                </td>
                                <td className="px-4 py-3 whitespace-nowrap">
                                  <button
                                    className="px-3.5 py-1 rounded-full bg-loud-soft hover:bg-loud text-loud hover:text-loud-ink border border-loud-border text-xs font-medium transition-colors"
                                    onClick={() =>
                                      viewSubmissionDetails(submission.id)
                                    }
                                  >
                                    View
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="flex items-center justify-center gap-4 pt-2">
                        <button
                          onClick={() => handlePageChange(submissionPage - 1)}
                          disabled={submissionPage === 1}
                          className="px-4 py-2 rounded-full bg-main-alt hover:bg-accent-2 text-ink-main border border-line-strong text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Previous
                        </button>

                        <span className="text-sm text-ink-muted">
                          Page {submissionPage} of{" "}
                          {Math.ceil(totalSubmissions / submissionsPerPage)}
                        </span>

                        <button
                          onClick={() => handlePageChange(submissionPage + 1)}
                          disabled={
                            submissionPage >=
                            Math.ceil(totalSubmissions / submissionsPerPage)
                          }
                          className="px-4 py-2 rounded-full bg-main-alt hover:bg-accent-2 text-ink-main border border-line-strong text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Next
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        )}

        {showSubmissionDetails && currentSubmission && (
          <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto">
            <div className="w-full max-w-4xl max-h-[90vh] bg-accent border border-line rounded-2xl shadow-elev flex flex-col overflow-hidden">
              <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-line bg-main-alt">
                <h2 className="text-lg font-semibold text-ink-main">
                  Submission Details
                </h2>
                <button
                  className="w-8 h-8 rounded-full flex items-center justify-center text-2xl leading-none text-ink-muted hover:text-ink-main hover:bg-accent-2 transition-colors"
                  onClick={() => setShowSubmissionDetails(false)}
                >
                  &times;
                </button>
              </div>

              <div className="p-6 overflow-y-auto flex-1 space-y-6">
                <div className="pb-6 border-b border-line">
                  <h3 className="text-base font-semibold text-ink-main mb-3">
                    Status
                  </h3>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <span
                      className={`self-start inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold capitalize ${getSubmissionStatusClasses(
                        currentSubmission.status
                      )}`}
                    >
                      {currentSubmission.status.replace("_", " ")}
                    </span>

                    <div className="flex items-center gap-2 text-sm">
                      <label
                        htmlFor="changeStatus"
                        className="text-ink-secondary font-medium"
                      >
                        Change Status:
                      </label>
                      <select
                        id="changeStatus"
                        onChange={(e) =>
                          updateSubmissionStatus(
                            currentSubmission.submission_id,
                            e.target.value
                          )
                        }
                        value={currentSubmission.status}
                        className="px-3 py-1.5 rounded-lg bg-recessed border border-line-strong text-ink-main text-sm focus:outline-none focus:border-loud"
                      >
                        <option value="pending">Pending</option>
                        <option value="in_review">In Review</option>
                        <option value="quoted">Quoted</option>
                        <option value="accepted">Accepted</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="pb-6 border-b border-line">
                  <h3 className="text-base font-semibold text-ink-main mb-4">
                    Basic Information
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-medium text-ink-muted">
                        Name:
                      </span>
                      <span className="text-sm text-ink-main break-words">
                        {currentSubmission.name}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-medium text-ink-muted">
                        Business:
                      </span>
                      <span className="text-sm text-ink-main break-words">
                        {currentSubmission.business_name || "N/A"}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-medium text-ink-muted">
                        Email:
                      </span>
                      <span className="text-sm text-ink-main break-words">
                        {currentSubmission.email}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-medium text-ink-muted">
                        Phone:
                      </span>
                      <span className="text-sm text-ink-main break-words">
                        {currentSubmission.phone}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-medium text-ink-muted">
                        Old Website:
                      </span>
                      <span className="text-sm text-ink-main break-words">
                        {currentSubmission.old_website ? (
                          <a
                            href={currentSubmission.old_website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-loud hover:underline"
                          >
                            {currentSubmission.old_website}
                          </a>
                        ) : (
                          "N/A"
                        )}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-medium text-ink-muted">
                        Date Submitted:
                      </span>
                      <span className="text-sm text-ink-main">
                        {formatDate(currentSubmission.submitted_at)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pb-6 border-b border-line">
                  <h3 className="text-base font-semibold text-ink-main mb-4">
                    Website Needs
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-medium text-ink-muted">
                        Website Type:
                      </span>
                      <span className="text-sm text-ink-main">
                        {currentSubmission.website_design_approach
                          .charAt(0)
                          .toUpperCase() +
                          currentSubmission.website_design_approach.slice(1)}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-medium text-ink-muted">
                        Page Count:
                      </span>
                      <span className="text-sm text-ink-main">
                        {currentSubmission.page_count}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-medium text-ink-muted">
                        Mobile First:
                      </span>
                      <span className="text-sm text-ink-main">
                        {currentSubmission.mobile_first ? "Yes" : "No"}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-medium text-ink-muted">
                        Convert Old Website:
                      </span>
                      <span className="text-sm text-ink-main">
                        {currentSubmission.convert_old_website ? "Yes" : "No"}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <span className="text-xs font-medium text-ink-muted block mb-1.5">
                      Description:
                    </span>
                    <p className="text-sm text-ink-secondary pl-3.5 border-l-2 border-loud-border whitespace-pre-line break-words">
                      {currentSubmission.website_description}
                    </p>
                  </div>
                </div>

                <div className="pb-6 border-b border-line">
                  <h3 className="text-base font-semibold text-ink-main mb-4">
                    Technical Details
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-medium text-ink-muted">
                        Frontend Technologies:
                      </span>
                      <span className="text-sm text-ink-main break-words">
                        {currentSubmission.frontend_technologies &&
                        currentSubmission.frontend_technologies.length > 0
                          ? currentSubmission.frontend_technologies.join(", ")
                          : "N/A"}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-medium text-ink-muted">
                        Backend:
                      </span>
                      <span className="text-sm text-ink-main">
                        {currentSubmission.backend}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-medium text-ink-muted">
                        Database:
                      </span>
                      <span className="text-sm text-ink-main">
                        {currentSubmission.database_type}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-medium text-ink-muted">
                        Integrations:
                      </span>
                      <span className="text-sm text-ink-main break-words">
                        {currentSubmission.integrations &&
                        currentSubmission.integrations.length > 0
                          ? currentSubmission.integrations.join(", ")
                          : "None"}
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  className={
                    currentSubmission.payment_gateway_enabled ||
                    currentSubmission.google_ads_enabled
                      ? "pb-6 border-b border-line"
                      : ""
                  }
                >
                  <h3 className="text-base font-semibold text-ink-main mb-4">
                    Budget &amp; Timeline
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-medium text-ink-muted">
                        Budget:
                      </span>
                      <span className="text-sm text-ink-main">
                        {currentSubmission.budget}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-medium text-ink-muted">
                        Timeline:
                      </span>
                      <span className="text-sm text-ink-main">
                        {currentSubmission.timeline}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-medium text-ink-muted">
                        Delivery Timeframe:
                      </span>
                      <span className="text-sm text-ink-main">
                        {currentSubmission.delivery_timeframe}
                      </span>
                    </div>
                  </div>

                  {currentSubmission.additional_info && (
                    <div className="mt-4">
                      <span className="text-xs font-medium text-ink-muted block mb-1.5">
                        Additional Information:
                      </span>
                      <p className="text-sm text-ink-secondary pl-3.5 border-l-2 border-loud-border whitespace-pre-line break-words">
                        {currentSubmission.additional_info}
                      </p>
                    </div>
                  )}
                </div>

                {currentSubmission.payment_gateway_enabled && (
                  <div
                    className={
                      currentSubmission.google_ads_enabled
                        ? "pb-6 border-b border-line"
                        : ""
                    }
                  >
                    <h3 className="text-base font-semibold text-ink-main mb-4">
                      Payment Gateway
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1">
                        <span className="text-xs font-medium text-ink-muted">
                          Enabled:
                        </span>
                        <span className="text-sm text-ink-main">Yes</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-xs font-medium text-ink-muted">
                          Gateway:
                        </span>
                        <span className="text-sm text-ink-main">
                          {currentSubmission.payment_gateway_type ||
                            "Not specified"}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {currentSubmission.google_ads_enabled && (
                  <div>
                    <h3 className="text-base font-semibold text-ink-main mb-4">
                      Google Ads
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div className="flex flex-col gap-1">
                        <span className="text-xs font-medium text-ink-muted">
                          Budget:
                        </span>
                        <span className="text-sm text-ink-main">
                          {currentSubmission.google_ads_budget ||
                            "Not specified"}
                        </span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-xs font-medium text-ink-muted">
                          Campaign Type:
                        </span>
                        <span className="text-sm text-ink-main">
                          {currentSubmission.google_ads_campaign_type ||
                            "Not specified"}
                        </span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-xs font-medium text-ink-muted">
                          Location:
                        </span>
                        <span className="text-sm text-ink-main">
                          {currentSubmission.google_ads_location ||
                            "Not specified"}
                        </span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-xs font-medium text-ink-muted">
                          Has Existing Account:
                        </span>
                        <span className="text-sm text-ink-main">
                          {currentSubmission.google_ads_has_account
                            ? "Yes"
                            : "No"}
                        </span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-xs font-medium text-ink-muted">
                          Needs Management:
                        </span>
                        <span className="text-sm text-ink-main">
                          {currentSubmission.google_ads_need_management
                            ? "Yes"
                            : "No"}
                        </span>
                      </div>
                    </div>

                    {currentSubmission.google_ads_keywords && (
                      <div className="mt-4">
                        <span className="text-xs font-medium text-ink-muted block mb-1.5">
                          Keywords:
                        </span>
                        <p className="text-sm text-ink-secondary pl-3.5 border-l-2 border-loud-border whitespace-pre-line break-words">
                          {currentSubmission.google_ads_keywords}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="flex justify-end px-6 py-4 border-t border-line bg-main-alt">
                <button
                  className="px-6 py-2 rounded-full bg-loud hover:bg-loud-hover text-loud-ink text-sm font-semibold transition-colors"
                  onClick={() => setShowSubmissionDetails(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "query-runner" && <QueryRunner />}
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-main text-ink-muted flex items-center justify-center p-8 text-sm">
          Loading dashboard...
        </div>
      }
    >
      <AdminDashboardContent />
    </Suspense>
  );
}
