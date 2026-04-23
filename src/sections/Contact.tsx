const Contact = () => {
  return (
    <div id="contact" className="bg-black px-6 py-20 text-white">
      <h2 className="mb-4 text-center text-4xl font-bold">Contact</h2>

      <p className="mb-12 text-center text-gray-500">
        Feel free to reach out for opportunities or collaborations
      </p>

      <div className="mx-auto grid max-w-3xl gap-8 md:grid-cols-2">
        <div className="space-y-6">
          <div>
            <h3 className="mb-1 text-lg font-semibold">Email</h3>
            <p className="text-gray-400">tminakshi19@gmail.com</p>
          </div>

          <div>
            <h3 className="mb-1 text-lg font-semibold">Phone</h3>
            <p className="text-gray-400">+91 7728047975</p>
          </div>

          <div>
            <h3 className="mb-1 text-lg font-semibold">LinkedIn</h3>
            <a
              href="https://linkedin.com/in/minakshitiwari5"
              target="_blank"
              rel="noreferrer"
              className="text-purple-400 hover:underline"
            >
              linkedin.com/in/minakshitiwari5
            </a>
          </div>

          <p className="text-sm leading-6 text-gray-500">
            Messages from this form will be forwarded to your email inbox. On
            the first submission, FormSubmit may send you a one-time activation
            email to confirm delivery.
          </p>
        </div>

        <form
          action="https://formsubmit.co/tminakshi19@gmail.com"
          method="POST"
          className="rounded-2xl border border-gray-800 bg-gray-900 p-6"
        >
          <input type="hidden" name="_subject" value="New portfolio contact message" />
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_template" value="table" />

          <label className="mb-2 block text-sm font-medium text-gray-300" htmlFor="name">
            Your Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Your Name"
            className="mb-4 w-full rounded-lg border border-gray-700 bg-gray-800 p-3 text-white outline-none transition focus:border-purple-500"
          />

          <label className="mb-2 block text-sm font-medium text-gray-300" htmlFor="email">
            Your Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="Your Email"
            className="mb-4 w-full rounded-lg border border-gray-700 bg-gray-800 p-3 text-white outline-none transition focus:border-purple-500"
          />

          <label className="mb-2 block text-sm font-medium text-gray-300" htmlFor="message">
            Your Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            placeholder="Your Message"
            className="mb-4 w-full rounded-lg border border-gray-700 bg-gray-800 p-3 text-white outline-none transition focus:border-purple-500"
          />

          <button
            type="submit"
            className="w-full rounded-lg bg-purple-500 py-3 transition hover:bg-purple-600"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
