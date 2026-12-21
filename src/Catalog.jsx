import { useEffect, useState } from "react";
import { servicesAPI } from "./services/api";

export default function Catalog() {
  const [services, setServices] = useState(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setFailed(false);
    servicesAPI.getAll().then(({ services }) => {
      if (!Array.isArray(services)) throw new Error("Invalid service list");
      if (active) setServices(services);
    }).catch(() => {
      if (active) setFailed(true);
    });
    return () => { active = false; };
  }, [attempt]);

  const matches = services?.filter(({ name, category, provider }) =>
    [name, category, provider?.name].join(" ").toLowerCase()
      .includes(query.trim().toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gray-100 p-6 text-navy-800 md:p-16">
      <div className="mx-auto max-w-6xl">
        <p className="text-2xl font-bold text-brand-500">RendezUp</p>
        <div className="my-8 rounded-3xl bg-navy-800 p-8 text-white md:p-12">
          <h1 className="mb-6 text-4xl font-bold">Find a service</h1>
          <input type="search" aria-label="Search services" placeholder="Search by service, category or provider"
            className="w-full max-w-lg rounded-xl bg-white p-4 text-navy-800"
            value={query} onChange={(event) => setQuery(event.target.value)} />
        </div>
        <div role="status">
          {failed ? <p>Services unavailable. <button className="underline" onClick={() => setAttempt(attempt + 1)}>Try again</button></p>
            : !services ? "Loading services…" : !services.length ? "No services available."
            : !matches.length ? "No matching services." : matches.length + " results"}
        </div>
        <div className="mt-4 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {matches?.map((item) => (
            <article key={item._id} className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="font-bold text-brand-500">{item.category}</p>
              <h2 className="my-3 text-2xl font-bold">{item.name}</h2>
              <p>{item.description}</p>
              <p className="mt-6 border-t pt-4">{item.provider?.name || "Unassigned"} · {item.duration} min</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
