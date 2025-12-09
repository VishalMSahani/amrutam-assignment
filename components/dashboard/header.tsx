import Image from 'next/image';

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white backdrop-blur shadow-sm">
      <div className="flex items-center justify-between px-8 py-3">
        <div className="flex items-center gap-1">
          <Image src="/logo/logo.png" alt="Crown Logo" width={64} height={64} />
          <Image src="/logo/textlogo.png" alt="Dashboard Logo" width={160} height={60} />
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-sm font-semibold text-primary">Liam Michael</div>
            <div className="text-xs text-muted-foreground">Admin</div>
          </div>
          <div className="h-10 w-10 overflow-hidden rounded-full border border-border">
            <img
              src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100"
              alt="Admin"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
