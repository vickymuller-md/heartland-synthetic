import example from "@/public/exercises/syn-01.json";

export function Handoff() {
  return (
    <section id="handoff" aria-labelledby="handoff-title" className="scroll-mt-24 border-y border-grid bg-terminal">
      <div className="mx-auto grid max-w-[1200px] items-start gap-10 px-6 py-16 lg:grid-cols-5 lg:gap-16 lg:py-24">
        <div className="space-y-5 lg:sticky lg:top-28 lg:col-span-2 print:static">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal-deep">Synthetic exercise · {example.exercise_id}</p>
          <h2 id="handoff-title" className="font-editorial text-3xl font-semibold tracking-tight text-cool md:text-4xl">
            Who owns the next call?
          </h2>
          <p className="leading-relaxed text-cool/85">
            A rural clinic requests help with access to medication. Take the sender, receiver and observer roles.
            At each step, decide what changed before opening the answer.
          </p>
          <p className="text-sm leading-relaxed text-cool/80">
            Toolkit {example.toolkit} · {example.notice} Times show sequence only. This example is separate from the Python package and the benchmark CSV.
          </p>
          <a href="/exercises/syn-01.json" download className="inline-block rounded-full bg-cool px-5 py-3 text-sm font-semibold text-white">
            Download the six events (JSON)
          </a>
          <p className="text-sm leading-relaxed text-cool">
            Compare acceptance A2 with the <a className="underline underline-offset-4" href="https://fhir.heartlandprotocol.org/#coverage">FHIR exercise</a> and
            the <a className="underline underline-offset-4" href="https://redcap.heartlandprotocol.org/#coverage">REDCap worksheet</a>.
            Neither system imports this example automatically.
          </p>
        </div>
        <div className="min-w-0 lg:col-span-3">
          <p className="mb-4 text-sm font-medium text-cool/80">{example.site_code} · {example.shift} · {example.scenarios.join(" / ")}</p>
          <ol className="divide-y divide-grid rounded-2xl border border-grid bg-panel">
            {example.events.map(({ id, time, event, question, answer }) => (
              <li key={id} className="break-inside-avoid">
                <details className="group">
                  <summary className="flex cursor-pointer items-baseline gap-3 px-4 py-5 text-cool focus-visible:outline-2 sm:gap-5 sm:px-6">
                    <span className="text-sm font-semibold tabular-nums text-signal-deep">{time}</span>
                    <span className="flex-1 text-sm leading-relaxed">
                      <span className="block font-semibold">{event}</span>
                      <span className="mt-1 block text-cool/75">{question}</span>
                    </span>
                    <span aria-hidden="true" className="text-xl text-signal-deep group-open:rotate-45">+</span>
                  </summary>
                  <p className="mx-4 mb-5 rounded-lg bg-terminal p-4 text-sm leading-relaxed text-cool sm:mx-6">{answer}</p>
                </details>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm leading-relaxed text-cool/85">
            Now <a className="font-medium underline underline-offset-4" href="https://app.heartlandprotocol.org/guide#implementation-readiness">rehearse the handoff</a> and
            compare the remaining gaps with the <a className="font-medium underline underline-offset-4" href="https://heartlandprotocol.org/implementation#resources">site worksheets</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
