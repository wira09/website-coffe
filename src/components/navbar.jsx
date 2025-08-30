// import { Link } from "react-router-dom";

const navbar = () => {
  return (
    <nav className="relative bg-white dark:after:pointer-events-none dark:after:absolute dark:after:inset-x-0 dark:after:bottom-0 dark:after:h-px dark:after:bg-white/10 fixed w-full top-0 left-0">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          {/* Logo desktop kiri */}
          <div className="flex shrink-0 items-center sm:flex hidden">
            <h1 className="text-black text-3xl">
              Wira <span className="text-stone-600 font-semibold">Coffe</span>
            </h1>
          </div>

          {/* Logo mobile tengah */}
          <div className="flex sm:hidden justify-center w-full">
            <h1 className="text-black text-3xl sm:text-sm">
              Wira
              <span className="text-stone-600 font-semibold ms-2 sm:text-xs">
                Coffe
              </span>
            </h1>
          </div>

          {/* Menu kanan */}
          <div className="hidden sm:block">
            <div className="flex space-x-4">
              <a
                href="#dashboard"
                aria-current="page"
                className="px-3 py-2 text-sm font-medium text-black hover:text-stone-400"
              >
                Dashboard
              </a>
              <a
                href="#menu"
                className="px-3 py-2 text-sm font-medium text-black hover:text-stone-400"
              >
                Menu
              </a>
              <a
                href="#order"
                className="px-3 py-2 text-sm font-medium text-black hover:text-stone-400"
              >
                Order
              </a>
            </div>
          </div>

          {/* Mobile menu button (kanan) */}
          <div className="absolute inset-y-0 right-0 flex items-center sm:hidden">
            <button
              type="button"
              command="--toggle"
              commandfor="mobile-menu"
              className="relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-zinc-300 focus:outline focus:outline-2 focus:-outline-offset-1 focus:outline-indigo-500"
            >
              <span className="sr-only">Open main menu</span>
              {/* Icon burger */}
              <svg
                className="size-6 [[aria-expanded='true']_&]:hidden"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {/* Icon close */}
              <svg
                className="size-6 [&:not([aria-expanded='true']_*)]:hidden"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path
                  d="M6 18 18 6M6 6l12 12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <el-disclosure
        id="mobile-menu"
        hidden
        className="sm:hidden [&:not([hidden])]:block"
      >
        <div className="space-y-1 px-2 pb-3 pt-2">
          <a
            href="#dashboard"
            aria-current="page"
            className="block rounded-md px-3 py-2 text-base font-medium text-zinc-600 hover:text-gray-400"
          >
            Dashboard
          </a>
          <a
            href="#menu"
            className="block rounded-md px-3 py-2 text-base font-medium text-zinc-600 hover:text-gray-400"
          >
            Menu
          </a>
          <a
            href="#order"
            className="block rounded-md px-3 py-2 text-base font-medium text-zinc-600 hover:text-gray-400"
          >
            Order
          </a>
        </div>
      </el-disclosure>
    </nav>
  );
};

export default navbar;
