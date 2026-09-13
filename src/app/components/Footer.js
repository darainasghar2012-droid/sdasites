export default function Footer() {
  return (
    <footer className="border-t border-border py-10 px-6 md:px-16 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray">
        <p>© {new Date().getFullYear()} SDA Sites. All rights reserved.</p>
        <p>Designed & Developed by SDA Sites</p>
      </div>
    </footer>
  );
}