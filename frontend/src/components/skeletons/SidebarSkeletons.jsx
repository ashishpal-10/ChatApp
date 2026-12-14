import { Users } from "lucide-react";

const SidebarSkeletons = () => {
  // Create 8 skeleton items
  const skeletonContacts = Array(8).fill(null);

  return (
    <aside className="flex h-full w-full min-w-0 flex-col border-r border-white/10 bg-slate-950/40">
      {/* Header */}
      <div className="w-full border-b border-white/10 p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <Users className="h-6 w-6 text-violet-400" />
          <span className="font-medium text-white">Contacts</span>
        </div>
      </div>

      {/* Skeleton Contacts */}
      <div className="w-full overflow-y-auto py-3">
        {skeletonContacts.map((_, idx) => (
          <div key={idx} className="flex w-full items-center gap-3 p-3">
            {/* Avatar skeleton */}
            <div className="relative">
              <div className="skeleton size-12 rounded-full" />
            </div>

            {/* User info skeleton */}
            <div className="min-w-0 flex-1 text-left">
              <div className="skeleton mb-2 h-4 w-32 max-w-full" />
              <div className="skeleton h-3 w-16" />
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default SidebarSkeletons;