export default function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-gray-600">
          © {new Date().getFullYear()} GenericCo. All rights reserved.
        </p>
        <ul className="flex items-center gap-4 text-sm">
          <li><a href="#" className="text-gray-600 hover:text-black">Privacy</a></li>
          <li><a href="#" className="text-gray-600 hover:text-black">Terms</a></li>
          <li><a href="#" className="text-gray-600 hover:text-black">Changelog</a></li>
        </ul>
      </div>
    </footer>
  );
}
