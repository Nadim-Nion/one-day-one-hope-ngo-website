import { useState } from "react";
import { meals, programs } from "../data";
export const Planner = ({ choose }: { choose: (n: string) => void }) => {
  const [count, num] = useState("10"),
    [price, cost] = useState(""),
    [meal, select] = useState(meals[0]);
  const valid =
    Number.isInteger(+count) &&
    +count > 0 &&
    +price > 0 &&
    +count <= 100000 &&
    +price <= 100000;
  return (
    <section className="tint" id="Meals">
      <div className="wrap space grid md:grid-cols-2 gap-10 items-center">
        <div>
          <small>Food menu</small>
          <h2>Plan a community meal</h2>
          <p>
            Choose a sample menu and enter a local price to estimate the cost of
            feeding a group. Share the plan with the team before buying
            supplies.
          </p>
          <img
            className="rounded-2xl w-full aspect-[2] object-cover"
            loading="lazy"
            src={programs[0].image}
            alt="Community food service"
          />
        </div>
        <div className="box">
          <h3>Meal calculator</h3>
          <label>
            Sample meal
            <select
              value={meal}
              onChange={(e) => {
                select(e.target.value);
                cost("");
              }}
            >
              {meals.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </label>
          <div className="flex flex-wrap gap-2">
            {[10, 100, 500, 1000].map((n) => (
              <button
                key={n}
                aria-pressed={+count === n}
                onClick={() => num(String(n))}
              >
                {n}
              </button>
            ))}
          </div>
          <label>
            Number of meals
            <input
              type="number"
              min="1"
              max="100000"
              value={count}
              onChange={(e) => num(e.target.value)}
            />
          </label>
          <label>
            Cost per meal (৳)
            <input
              type="number"
              min=".01"
              step=".01"
              max="100000"
              placeholder="Enter your price"
              value={price}
              onChange={(e) => cost(e.target.value)}
            />
          </label>
          <output className="block mb-5 font-bold" aria-live="polite">
            {valid
              ? "Estimated total ৳" +
                (+count * +price).toLocaleString("en-BD", {
                  maximumFractionDigits: 2,
                })
              : "Enter a whole meal count and a positive price."}
          </output>
          <button
            className="pill"
            disabled={!valid}
            onClick={() =>
              choose(
                "I can help arrange " +
                  count +
                  " meals (" +
                  meal +
                  ") at an estimated ৳" +
                  price +
                  " each.",
              )
            }
          >
            Offer to help
          </button>
        </div>
      </div>
    </section>
  );
};
