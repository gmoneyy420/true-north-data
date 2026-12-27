const SERVICES = [
  "Roofing & Storm Repair",
  "Siding & Gutters",
  "Windows & Doors",
  "Interior Remodeling & Flooring",
  "HVAC & Heating/Cooling",
  "Landscaping & Lawn Care",
  "Snow Removal / Property Maintenance",
  "Other Home Project",
];

const TIMELINES = ["ASAP", "Within 30 days", "1–3 months", "Just planning"];

const CONSENT =
  "I agree to be contacted by one matched local contractor by phone, text, or email about my project. No spam or mass sharing.";

export function QuoteRequestForm() {
  return (
    <form
      className="hq-form"
      action="https://formsubmit.co/sales@truenorthdata.pro"
      method="POST"
    >
      <input type="hidden" name="_subject" value="New Homeowner Quote Request — True North Local Quote Match" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_next" value="https://truenorthdata.pro/thank-you/?pack=homeowner-quote" />
      <input type="hidden" name="_captcha" value="false" />
      <input className="hq-honey" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <fieldset className="hq-services">
        <legend>Service needed</legend>
        <div className="hq-pills">
          {SERVICES.map((service, index) => (
            <label className="hq-pill" key={service}>
              <input type="radio" name="service" value={service} required={index === 0} />
              <span>{service}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="hq-grid">
        <label>
          Homeowner Name
          <input name="name" autoComplete="name" required maxLength={120} />
        </label>
        <label>
          Phone
          <input name="phone" type="tel" autoComplete="tel" inputMode="tel" required maxLength={40} />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" inputMode="email" required maxLength={160} />
        </label>
        <label>
          City &amp; ZIP Code
          <input name="location" autoComplete="postal-code" required maxLength={120} placeholder="Eau Claire, WI 54701" />
        </label>
      </div>

      <label>
        Project Details
        <textarea
          name="details"
          rows={4}
          maxLength={2000}
          placeholder="Tell us a little about the project, such as storm damage, a repair, or a remodel."
        />
      </label>

      <fieldset className="hq-services">
        <legend>Preferred Timeline</legend>
        <div className="hq-pills">
          {TIMELINES.map((timeline, index) => (
            <label className="hq-pill" key={timeline}>
              <input type="radio" name="timeline" value={timeline} required={index === 0} defaultChecked={index === 1} />
              <span>{timeline}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="hq-consent">
        <input name="consent" type="checkbox" value="yes" required />
        <span>{CONSENT}</span>
      </label>

      <button className="hq-submit" type="submit">
        Get My Free Quote
      </button>
      <p className="hq-note">100% free for homeowners. Zero obligation. One local pro, never a list of callers.</p>
    </form>
  );
}
