import { useMemo, useState } from "react";

const initialValues = {
  amount: "2500000",
  rate: "8.5",
  years: "20",
};

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

function App() {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});

  const errors = {
    amount:
      values.amount === ""
        ? "Enter a loan amount."
        : Number(values.amount) < 10000 || Number(values.amount) > 100000000
          ? "Enter an amount between ₹10,000 and ₹10 crore."
          : "",
    rate:
      values.rate === ""
        ? "Enter an interest rate."
        : Number(values.rate) < 0 || Number(values.rate) > 50
          ? "Enter a rate between 0% and 50%."
          : "",
    years:
      values.years === ""
        ? "Enter a loan tenure."
        : Number(values.years) < 1 || Number(values.years) > 30
          ? "Choose a tenure between 1 and 30 years."
          : "",
  };
  const hasErrors = Object.values(errors).some(Boolean);

  const result = useMemo(() => {
    if (hasErrors) return null;

    const principal = Number(values.amount);
    const months = Number(values.years) * 12;
    const monthlyRate = Number(values.rate) / 1200;
    const emi =
      monthlyRate === 0
        ? principal / months
        : (principal * monthlyRate * (1 + monthlyRate) ** months) /
          ((1 + monthlyRate) ** months - 1);

    return {
      emi,
      interest: emi * months - principal,
      total: emi * months,
    };
  }, [hasErrors, values]);

  const updateValue = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const markTouched = (event) => {
    setTouched((current) => ({ ...current, [event.target.name]: true }));
  };

  const fields = [
    {
      name: "amount",
      label: "Loan amount",
      prefix: "₹",
      suffix: "",
      min: 10000,
      max: 100000000,
      step: 10000,
      helper: "₹10,000 – ₹10 crore",
    },
    {
      name: "rate",
      label: "Interest rate",
      prefix: "",
      suffix: "%",
      min: 0,
      max: 50,
      step: 0.1,
      helper: "Per annum",
    },
    {
      name: "years",
      label: "Loan tenure",
      prefix: "",
      suffix: "years",
      min: 1,
      max: 30,
      step: 1,
      helper: "1 – 30 years",
    },
  ];

  return (
    <main className="min-h-screen bg-[#fbfcf9] font-sans text-[#27352c]">
      <div>
        <header className="flex min-h-[70px] items-center justify-between border-b border-[#e8e9e5] sm:min-h-[88px] fixed top-0 z-10 w-full bg-[#fbfcf9] px-[15px] sm:px-[30px]">
          <img
            src="C:\DhivyaJL\React\CreditSamadhaan\emi-calculator\src\assets\Logo.png"
            alt="Brand Logo"
            className="h-15 w-35"
          />
          <span className="text-xs font-medium tracking-[0.02em] text-[#818981]">
            A clearer way to plan
          </span>
        </header>
        <div className="mx-auto w-[calc(100%-2rem)] max-w-[1120px] sm:w-[calc(100%-4rem)]">
          <section
            className="pb-[30px] pt-12 sm:pb-[42px] sm:pt-[70px]  mt-12"
            aria-labelledby="page-title"
          >
            <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.13em] text-[#738267]">
              <span className="size-[7px] rounded-full bg-[#9ac53b]" /> LOAN
              PLANNER
            </span>
            <h1
              className="mb-[10px] mt-[13px] text-[clamp(36px,5vw,52px)] font-medium leading-[1.08] tracking-[-2.5px] text-[#18251f]"
              id="page-title"
            >
              Plan your next move.
            </h1>
            <p className="text-[15px] text-[#747d76]">
              Get a clear picture of your monthly payments before you commit.
            </p>
          </section>

          <section
            className="grid overflow-hidden rounded-[14px] border border-[#e8eae5] bg-white shadow-[0_18px_55px_rgb(34_50_39_/_6%)] md:grid-cols-[1fr_0.83fr]"
            aria-label="Loan EMI calculator"
          >
            <div className="p-6 sm:p-[34px_40px_30px]">
              <div className="mb-[30px] flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold tracking-[0.13em] text-[#738267]">
                    YOUR LOAN
                  </span>
                  <h2 className="mt-[7px] text-[21px] font-semibold tracking-[-0.55px] text-[#203027]">
                    Tell us the details
                  </h2>
                </div>
                <span className="text-[19px] text-[#9aab89]" aria-hidden="true">
                  ↗
                </span>
              </div>

              <div className="grid gap-[22px]">
                {fields.map((field) => {
                  const error = touched[field.name] && errors[field.name];
                  const inputId = `loan-${field.name}`;

                  return (
                    <div key={field.name}>
                      <div className="mb-[9px] flex items-baseline justify-between gap-2.5 max-[380px]:flex-col max-[380px]:items-start max-[380px]:gap-[3px]">
                        <label
                          className="text-xs font-semibold text-[#354139]"
                          htmlFor={inputId}
                        >
                          {field.label}
                        </label>
                        <span className="text-[10px] text-[#9aa198]">
                          {field.helper}
                        </span>
                      </div>
                      <div
                        className={`flex h-[49px] items-center rounded-[7px] border bg-white px-[15px] transition-[border-color,box-shadow] focus-within:border-[#9cbe50] focus-within:shadow-[0_0_0_3px_rgb(156_190_80_/_15%)] ${error ? "border-[#d76d62]" : "border-[#e2e6df]"}`}
                      >
                        {field.prefix && (
                          <span className="mr-2.5 text-[13px] font-semibold text-[#778177]">
                            {field.prefix}
                          </span>
                        )}
                        <input
                          className="h-full w-full appearance-none border-0 bg-transparent p-0 text-[15px] font-semibold text-[#26342b] outline-none"
                          id={inputId}
                          name={field.name}
                          type="number"
                          inputMode="decimal"
                          min={field.min}
                          max={field.max}
                          step={field.step}
                          value={values[field.name]}
                          onChange={updateValue}
                          onBlur={markTouched}
                          aria-invalid={Boolean(error)}
                          aria-describedby={
                            error ? `${inputId}-error` : undefined
                          }
                        />
                        {field.suffix && (
                          <span className="ml-2.5 whitespace-nowrap text-[13px] font-semibold text-[#778177]">
                            {field.suffix}
                          </span>
                        )}
                      </div>
                      {error && (
                        <p
                          className="mt-[6px] text-[11px] text-[#b8463d]"
                          id={`${inputId}-error`}
                        >
                          {error}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
              <p className="mt-[27px] flex items-center gap-2 text-[10px] text-[#959d94]">
                <span
                  className="grid size-[14px] shrink-0 place-items-center rounded-full border border-[#b5c1a8] text-[9px] text-[#82936f]"
                  aria-hidden="true"
                >
                  i
                </span>{" "}
                This estimate is for planning purposes and isn’t a loan offer.
              </p>
            </div>

            <aside
              className="bg-[#f5f7f1] p-6 sm:p-[35px_36px_28px]"
              aria-live="polite"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold tracking-[0.13em] text-[#738267]">
                  YOUR ESTIMATE
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-[20px] bg-[#e8f1d8] px-2 py-[5px] text-[8px] font-extrabold tracking-[0.1em] text-[#738b47]">
                  <span className="size-[5px] rounded-full bg-[#9ac53b]" /> LIVE
                </span>
              </div>
              <p className="mb-[5px] mt-[27px] text-xs text-[#748074] sm:mt-[37px]">
                Your monthly EMI
              </p>
              <p className="text-[clamp(31px,4vw,40px)] font-semibold leading-[1.15] tracking-[-1.7px] text-[#1d2b22]">
                {result ? formatCurrency(result.emi) : "—"}
              </p>
              <div className="my-[28px] h-px bg-[#e0e5da]" />
              <div className="my-[15px] flex justify-between gap-2.5 text-[11px] text-[#758075]">
                <span>Total interest</span>
                <strong className="text-right text-xs font-semibold text-[#2e3b31]">
                  {result ? formatCurrency(result.interest) : "—"}
                </strong>
              </div>
              <div className="my-[15px] flex justify-between gap-2.5 text-[11px] text-[#758075]">
                <span>Total amount payable</span>
                <strong className="text-right text-xs font-semibold text-[#2e3b31]">
                  {result ? formatCurrency(result.total) : "—"}
                </strong>
              </div>
              <div
                className="mt-[26px] flex h-[6px] overflow-hidden rounded-[5px] bg-[#d8e6ba]"
                aria-label="Principal and interest breakdown"
              >
                <div
                  className="min-w-px flex-none bg-[#a9cc5d]"
                  style={{
                    width: result
                      ? `${(Number(values.amount) / result.total) * 100}%`
                      : "50%",
                  }}
                />
                <div className="flex-1 bg-[#d8e6ba]" />
              </div>
              <div className="mt-[11px] flex gap-[18px]">
                <span className="inline-flex items-center gap-1.5 text-[9px] text-[#7c867b]">
                  <i className="size-[7px] rounded-[2px] bg-[#a9cc5d]" />{" "}
                  Principal
                </span>
                <span className="inline-flex items-center gap-1.5 text-[9px] text-[#7c867b]">
                  <i className="size-[7px] rounded-[2px] bg-[#d8e6ba]" />{" "}
                  Interest
                </span>
              </div>
              <div className="mt-7 flex items-center gap-[11px] border-t border-[#e0e5da] pt-[17px] text-[10px] leading-[1.65] text-[#7b867b]">
                <span
                  className="grid size-[29px] shrink-0 place-items-center rounded-[7px] border border-[#dfe6d4] text-[15px] text-[#829c54]"
                  aria-hidden="true"
                >
                  ▦
                </span>
                <span>
                  Fixed monthly payments
                  <br />
                  <strong className="font-semibold text-[#3a493b]">
                    for {values.years || "—"} years
                  </strong>
                </span>
              </div>
            </aside>
          </section>

          <footer className="flex flex-col gap-2 py-[23px] pb-[35px] text-[10px] font-medium tracking-[0.02em] text-[#818981] sm:flex-row sm:justify-between">
            <span>Make confident money moves.</span>
            <span>EMI = Equated Monthly Instalment</span>
          </footer>
        </div>
      </div>
    </main>
  );
}

export default App;
