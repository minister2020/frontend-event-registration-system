import React, { useEffect, useMemo, useState } from "react";

type Event = {
  id: number;
  name: string;
  description?: string;
  startAt: string;
  endAt?: string;
  hallAddress: string;
};

type Registration = {
  fatherName: string;
  motherName: string;
  kindergartenOrPrimaryNames?: string;
  juniorSecondaryNames?: string;
  seniorSecondaryNames?: string;
  undergraduateOrGraduateNames?: string;
  address: string;
  contactNumber: string;
  email?: string;
};

export default function EventRegistration() {
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedEventId, setSelectedEventId] = useState<number | "">("");
  const [form, setForm] = useState<Registration>({
    fatherName: "",
    motherName: "",
    kindergartenOrPrimaryNames: "",
    juniorSecondaryNames: "",
    seniorSecondaryNames: "",
    undergraduateOrGraduateNames: "",
    address: "",
    contactNumber: "",
    email: "",
  });

  const [status, setStatus] = useState<string>("");

  const selectedEvent = useMemo(
    () => events.find((e) => e.id === selectedEventId),
    [events, selectedEventId]
  );

  useEffect(() => {
    fetch("http://localhost:8080/api/events")
      .then((r) => r.json())
      .then(setEvents)
      .catch(() => setEvents([]));
  }, []);

  function submit(e: React.FormEvent) {
    e.preventDefault();

    if (!selectedEventId) {
      setStatus("❌ Please select an event");
      return;
    }

    if (
      !form.fatherName.trim() ||
      !form.motherName.trim() ||
      !form.address.trim() ||
      !form.contactNumber.trim()
    ) {
      setStatus("❌ Please fill all required fields");
      return;
    }

    setStatus("Submitting...");

    fetch(`http://localhost:8080/api/events/${selectedEventId}/registrations`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then((r) => {
        if (!r.ok) throw new Error("Failed");
        return r.json();
      })
      .then(() => {
        setStatus("✅ Registered successfully! Confirmation sent.");
        setForm({
          fatherName: "",
          motherName: "",
          kindergartenOrPrimaryNames: "",
          juniorSecondaryNames: "",
          seniorSecondaryNames: "",
          undergraduateOrGraduateNames: "",
          address: "",
          contactNumber: "",
          email: "",
        });
        setSelectedEventId("");
      })
      .catch(() => setStatus("❌ Failed to register"));
  }

  return (
    <div className="container">
      <h1 className="title">📝 Event Registration</h1>

      <form onSubmit={submit} className="form">
        {/* Event Selection */}
        <div className="form-group">
          <label>Event *</label>
          <select
            value={selectedEventId}
            onChange={(e) =>
              setSelectedEventId(e.target.value ? Number(e.target.value) : "")
            }
            required
          >
            <option value="">Select an event</option>
            {events.map((ev) => (
              <option key={ev.id} value={ev.id}>
                {ev.name}
              </option>
            ))}
          </select>
        </div>

        {selectedEvent && (
          <p className="hint">📍 Hall: {selectedEvent.hallAddress}</p>
        )}

        {/* Parents' Info */}
        <div className="grid">
          <div className="form-group">
            <label>Father's Name *</label>
            <input
              required
              value={form.fatherName}
              onChange={(e) =>
                setForm({ ...form, fatherName: e.target.value })
              }
            />
          </div>
          <div className="form-group">
            <label>Mother's Name *</label>
            <input
              required
              value={form.motherName}
              onChange={(e) =>
                setForm({ ...form, motherName: e.target.value })
              }
            />
          </div>
        </div>

        {/* Children Categories */}
        <div className="form-group">
          <label>Kindergarten / Primary</label>
          <input
            type="text"
            value={form.kindergartenOrPrimaryNames}
            onChange={(e) =>
              setForm({ ...form, kindergartenOrPrimaryNames: e.target.value })
            }
            placeholder="Enter names separated by commas (e.g. Aisha, Tunde)"
          />
        </div>

        <div className="form-group">
          <label>Junior Secondary</label>
          <input
            type="text"
            value={form.juniorSecondaryNames}
            onChange={(e) =>
              setForm({ ...form, juniorSecondaryNames: e.target.value })
            }
            placeholder="Enter names separated by commas"
          />
        </div>

        <div className="form-group">
          <label>Senior Secondary</label>
          <input
            type="text"
            value={form.seniorSecondaryNames}
            onChange={(e) =>
              setForm({ ...form, seniorSecondaryNames: e.target.value })
            }
            placeholder="Enter names separated by commas"
          />
        </div>

        <div className="form-group">
          <label>Undergraduate / Graduate</label>
          <input
            type="text"
            value={form.undergraduateOrGraduateNames}
            onChange={(e) =>
              setForm({
                ...form,
                undergraduateOrGraduateNames: e.target.value,
              })
            }
            placeholder="Enter names separated by commas"
          />
        </div>

        {/* Address & Contact */}
        <div className="form-group">
          <label>Address *</label>
          <input
            required
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />
        </div>

        <div className="grid">
          <div className="form-group">
            <label>Contact Number *</label>
            <input
              required
              value={form.contactNumber}
              onChange={(e) =>
                setForm({ ...form, contactNumber: e.target.value })
              }
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
        </div>

        <button type="submit" className="btn">
          Register
        </button>
      </form>

      {status && <p className="status">{status}</p>}
    </div>
  );
}
