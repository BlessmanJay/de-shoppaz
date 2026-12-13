import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

const faqCategories = [
  {
    title: "Orders",
    questions: [
      {
        question: "How do I place an order?",
        answer:
          "Browse our products, select the items you want, add them to your cart, and proceed to checkout. Provide your delivery details and follow the checkout instructions.",
      },
      {
        question: "Can I modify or cancel my order?",
        answer:
          "Please contact our support team as soon as possible if you need to modify or cancel an order. Changes may not be possible once an order has been processed or dispatched.",
      },
      {
        question: "How can I track my order?",
        answer:
          "Order tracking will be available once our order management system is fully implemented. You can contact our support team for assistance with an order.",
      },
    ],
  },
  {
    title: "Payments",
    questions: [
      {
        question: "What payment methods do you accept?",
        answer:
          "Available payment methods will be displayed during checkout. Our payment options will be confirmed before the store officially launches.",
      },
      {
        question: "Is it safe to make payments on De Shoppaz?",
        answer:
          "We intend to use secure payment processing services to protect customer payment information. Never share your card PIN or banking password with anyone.",
      },
    ],
  },
  {
    title: "Shipping & Delivery",
    questions: [
      {
        question: "How long does delivery take?",
        answer:
          "Delivery timelines will depend on your location and the selected delivery option. Confirmed delivery estimates will be provided when our delivery arrangements are finalized.",
      },
      {
        question: "How much does delivery cost?",
        answer:
          "Delivery charges depend on the delivery method and destination. Any applicable charges will be displayed during checkout.",
      },
      {
        question: "Do you deliver outside your location?",
        answer:
          "Our delivery coverage will be announced before launch. Please contact us to enquire about delivery to your area.",
      },
    ],
  },
  {
    title: "Returns & Refunds",
    questions: [
      {
        question: "Can I return a product?",
        answer:
          "Our return eligibility requirements and procedures will be published before launch. Please contact our support team if you have a concern about a product.",
      },
      {
        question: "How long do refunds take?",
        answer:
          "Refund processing timelines will depend on the approved refund procedure and payment method. Our refund policy will provide the confirmed details.",
      },
    ],
  },
  {
    title: "Products & Accounts",
    questions: [
      {
        question: "How do I know if a product is available?",
        answer:
          "Product availability is indicated on the product page. Availability information will be subject to confirmation when your order is processed.",
      },
      {
        question: "Do I need an account to shop?",
        answer:
          "You can currently browse products and use the shopping cart without creating an account. Any future account requirements will be communicated clearly.",
      },
    ],
  },
];

function FAQ() {
  const [openQuestion, setOpenQuestion] = useState(null);

  const toggleQuestion = (questionId) => {
    setOpenQuestion((current) => (current === questionId ? null : questionId));
  };

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <section className="mx-auto max-w-3xl text-center">
        <p className="font-semibold uppercase tracking-wider text-emerald-600">
          Help Center
        </p>

        <h1 className="mt-4 text-4xl font-bold text-gray-900 sm:text-5xl">
          Frequently Asked Questions
        </h1>

        <p className="mt-5 text-lg leading-8 text-gray-600">
          Find answers to common questions about shopping, payments, delivery
          and more.
        </p>
      </section>

      <section className="mx-auto mt-16 max-w-3xl space-y-10">
        {faqCategories.map((category, categoryIndex) => (
          <div key={category.title}>
            <h2 className="mb-4 text-xl font-bold text-gray-900">
              {category.title}
            </h2>

            <div className="divide-y divide-gray-200 rounded-xl border border-gray-200">
              {category.questions.map((item, questionIndex) => {
                const questionId = `${categoryIndex}-${questionIndex}`;
                const isOpen = openQuestion === questionId;

                return (
                  <div key={questionId} className="px-5">
                    <button
                      type="button"
                      onClick={() => toggleQuestion(questionId)}
                      aria-expanded={isOpen}
                      aria-controls={`answer-${questionId}`}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left font-semibold text-gray-800 transition hover:text-emerald-700"
                    >
                      <span>{item.question}</span>

                      <ChevronDownIcon
                        className={`size-5 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-emerald-600" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={`answer-${questionId}`}
                        className="pb-5 pr-8 text-sm leading-7 text-gray-600"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      <section className="mt-20 rounded-2xl bg-emerald-50 px-6 py-10 text-center">
        <h2 className="text-2xl font-bold text-gray-900">
          Still have questions?
        </h2>

        <p className="mt-3 text-gray-600">
          Our team will be happy to assist you.
        </p>

        <Link
          to="/contact"
          className="mt-6 inline-block rounded-lg bg-emerald-600 px-7 py-3 font-semibold text-white transition hover:bg-emerald-700"
        >
          Contact Us
        </Link>
      </section>
    </main>
  );
}

export default FAQ;
