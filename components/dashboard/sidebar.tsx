'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

export function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { icon: '/nav-icons/Frame.svg', label: 'Dashboard', href: '/' },
    { icon: '/nav-icons/Frame-1.svg', label: 'Doctors', href: '/doctors' },
    { icon: '/nav-icons/Frame-2.svg', label: 'Patients', href: '/patients' },
    { icon: '/nav-icons/Frame-3.svg', label: 'Appointments', href: '/appointments' },
    { icon: '/nav-icons/Frame-4.svg', label: 'Specialties', href: '/specialties' },
    {
      icon: '/nav-icons/Frame-5.svg',
      label: 'Product',
      href: '/products',
      subItems: [
        { label: 'Product List', href: '/product/product-list' },
        { label: 'Add Products', href: '/product/add-product' }
      ]
    },
    { icon: '/nav-icons/Frame-6.svg', label: 'Coupons', href: '/coupons' },
    { icon: '/nav-icons/Frame-7.svg', label: 'Concerns', href: '/concerns' },
    { icon: '/nav-icons/Frame-8.svg', label: 'Referral', href: '/referral' },
    { icon: '/nav-icons/Frame-9.svg', label: 'Customization', href: '/customization' },
    { icon: '/nav-icons/Frame-10.svg', label: 'Wallet', href: '/wallet' },
    { icon: '/nav-icons/Frame-11.svg', label: 'Refund', href: '/refund' },
  ];

  return (
    <aside className="sticky top-[72px] hidden h-[calc(100vh-72px)] w-72 shrink-0  py-8 backdrop-blur  md:block">
      <div className="rounded-r-2xl bg-white p-4">
        <div className="mb-4 text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">Menu</div>
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const hasSubItems = item.subItems && item.subItems.length > 0;
            const isSectionActive =
              pathname === item.href ||
              (!!item.subItems && item.subItems.some((sub) => pathname.startsWith(sub.href)));

            return (
              <div key={item.label} className="space-y-1">
                <Link
                  href={item.href}
                  className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    isSectionActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                  }`}
                >
                  <span className={`flex h-10 w-10 items-center justify-center  ${
                      isSectionActive ? ' text-primary' : 'border-border'
                    }`}>
                    <Image src={item.icon} alt={item.label} width={20} height={20} className="h-10 w-10" />
                  </span>
                  <span className="flex-1">{item.label}</span>
                </Link>

                {hasSubItems && (
                  <div className="space-y-1 pl-12">
                    {item.subItems!.map((subItem) => {
                      const isSubActive = pathname.startsWith(subItem.href);
                      return (
                        <Link
                          key={subItem.label}
                          href={subItem.href}
                          className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                            isSubActive
                              ? 'bg-primary/5 text-primary font-semibold'
                              : 'text-muted-foreground hover:text-foreground'
                          }`}
                        >
                          {subItem.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
