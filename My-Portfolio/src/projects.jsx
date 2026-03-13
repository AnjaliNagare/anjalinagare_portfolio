 import {
  Card,
  CardHeader,
  CardBody,
  Typography,
  Button,
} from "@material-tailwind/react";
import { Link } from "react-router-dom";

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen flex flex-col items-center justify-center text-center px-6"
    >
      <h2 className="font-serif text-5xl font-medium leading-tight tracking-tight text-gray-900">Featured Projects</h2>
      <p className="max-w-xl text-xl mb-12">
        Here are some of the projects I have worked on.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-6xl">
        {/* 🔹 Project 1: Mental Health Journal */}
        <Card className="w-full shadow-xl">
          <CardHeader floated={false} className="overflow-hidden h-80">
            <img
              src="Mindmirror.png"
              alt="Mental Health Journal"
              className="w-full h-full object-cover rounded-lg"
            />
          </CardHeader>

          <CardBody className="text-left">
            <Typography variant="h4" className="mb-2">
             Mind Mirror - Mental Health Journal
            </Typography>
            <div className="flex gap-3 flex-wrap">
              <Link to="/project/mindmirror">
              <button className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition text-sm">
                View Project
              </button>
              </Link>
              <a href="https://github.com/caramueting/techlabs_hh_webdev_group4" target="_blank" rel="noopener noreferrer">
                <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition text-sm">
                  GitHub
                </button>
              </a>
            </div>
          </CardBody>
        </Card>

        {/* 🔹 Project 2: UX Buddy */}
        <Card className="w-full shadow-xl">
          <CardHeader floated={false} className="overflow-hidden h-80">
            <img
              src="/Ux_buddy2.png"
              alt="UX Buddy"
              className="w-full h-full object-cover rounded-lg"
            />
          </CardHeader>

          <CardBody className="text-left">
            <Typography variant="h4" className="mb-2">
              UX Buddy – AI-Powered UX Writing Assistant
            </Typography>

            
            <div className="flex gap-3 flex-wrap">
              <Link to="/project/uxbuddy">
              <button className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition text-sm">
                View Project
              </button>
              </Link>
              <a href="https://github.com/AnjaliNagare/ux-buddy" target="_blank" rel="noopener noreferrer">
                <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition text-sm">
                  GitHub
                </button>
              </a>
            </div>
          </CardBody>
        </Card>
      </div>
    </section>
  );
}
