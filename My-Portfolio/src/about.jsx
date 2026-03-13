export default function About() {
  return (
    <section id="about" className="min-h-screen grid place-items-center px-6 py-24">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left: Image */}
        <div className="flex justify-center hover:scale-125 transition-zoom">
          <div className="relative">
            <div className="w-48 sm:w-56 md:w-64 rounded-full bg-gradient-to-br from-purple-400 via-fuchsia-400 to-amber-300 p-1 shadow-xl">
              <div className="w-full rounded-full bg-white dark:bg-slate-900 grid place-items-center">
                <img
                  src="/profile.jpg"
                  alt="My profile photo"
                  width={256}
                  height={256}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Text */}
        <div className="backdrop-blur-sm bg-white/70 dark:bg-gray-800/70 rounded-xl shadow-lg p-6 sm:p-8">
          <h1 className="font-serif text-3xl font-medium leading-tight tracking-tight text-gray-900">
  Fullstack Web Developer
</h1>
          <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
            I’m a junior full-stack developer who loves building things for the web. I enjoy solving problems, learning new
            technologies, and seeing my ideas come to life in real applications. I’m currently focused on improving my skills
            in Typescript, React, and Node.js while working on personal projects.
          </p>

          <p className="mt-4 text-slate-700 dark:text-slate-200 leading-relaxed">
            Outside of coding, I enjoy fitness and keeping up with new trends in web development.
          </p>
        </div>
      </div>
    </section>
  );
}
