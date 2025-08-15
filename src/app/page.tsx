import { Suspense } from "react";
import Posts from "../components/Posts";

const Page = () => {
  return (
    <div>
      <nav></nav>
      <main className="mx-auto p-4 m-3">
        <h1 className="text-2xl font-bold text-center font-mono ">
          Welcome to Blog'z
        </h1>
        <p className="text-center p-2 text-gray-500">
          A Clean, Functional Content and Updated Info.
        </p>

        <section className="mt-10 text-center">
          <Suspense fallback="loading posts...">
            <Posts />
          </Suspense>
        </section>
      </main>
    </div>
  );
};

export default Page;
