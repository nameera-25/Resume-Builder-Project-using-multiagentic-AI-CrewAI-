import { Link } from 'react-router-dom'

const Banner = () => {
  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap');
          *{ font-family: "Geist", sans-serif; }
        `}
      </style>

      <header className="flex flex-col items-center px-4 py-6">
        <nav className="flex items-center justify-between w-full max-w-5xl px-4 py-3 bg-white border border-zinc-200 rounded-2xl shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-950 text-white font-semibold">
              RB
            </div>
            <p className="text-sm font-semibold text-zinc-900">Resume Builder</p>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/" className="text-sm text-zinc-900 hover:text-zinc-700">
              Home
            </Link>
            <Link to="/about" className="text-sm text-zinc-900 hover:text-zinc-700">
              About
            </Link>
            <Link to="/contact" className="text-sm text-zinc-900 hover:text-zinc-700">
              Contact
            </Link>
          </div>

          <Link
            to="/Login"
            className="bg-zinc-950 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-zinc-800 transition"
          >
            LogIn
          </Link>
        </nav>

        <h1 className="text-5xl md:text-[54px] text-center max-w-[600px] mt-10 font-medium leading-tight">
          Build Your Dream Resume
        </h1>

        <p className="text-base text-zinc-700 text-center max-w-[420px] mt-4">
          Create an ATS-friendly resume in minutes and match with your dream job.
        </p>

        <div className="flex gap-4 mt-8">
          <Link
            to="/app/builder"
            className="bg-zinc-950 text-white px-6 py-3 rounded-2xl text-sm hover:bg-zinc-800 transition"
          >
          Get Started
          </Link>

          <Link
            to="/features"
            className="bg-white border border-zinc-200 px-6 py-3 rounded-2xl text-sm hover:border-zinc-300 transition"
          >
            See Features
          </Link>
        </div>
      </header>
    </>
  )
}

export default Banner

