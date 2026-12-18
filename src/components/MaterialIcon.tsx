const down = "M6 9l6 6 6-6";
const team = "M15 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0M6 20v-2a6 5 0 0 1 12 0v2M5 6a3 3 0 0 0 0 6m14-6a3 3 0 0 1 0 6M2 19v-2q0-2 2-2m18 4v-2q0-2-2-2";
const paths: Record<string,string> = {
  menu: "M3 5h18M3 12h18M3 19h18",
  close: "M5 5l14 14M5 19L19 5",
  arrow_forward: "M3 12h18m-7-7 7 7-7 7",
  arrow_back: "M21 12H3m7 7-7-7 7-7",
  arrow_downward: "M12 3v18m-7-7 7 7 7-7",
  keyboard_arrow_down: down,
  keyboard_arrow_up: "M6 15l6-6 6 6",
  expand_more: down,
  chevron_right: "M9 6l6 6-6 6",
  favorite: "M12 21 4 13C-2 6 7 0 12 7c5-7 14-1 8 6Z",
  psychology: "M7 22v-5C0 10 5 2 12 2c5 0 7 3 7 7l3 5h-3v4h-6v4M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  front_hand: "M7 13V5a1.5 1.5 0 0 1 3 0v6-8a1.5 1.5 0 0 1 3 0v8-7a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v8c0 9-10 9-13 4L2 12q1-3 5 1Z",
  bolt: "M14 2 4 14h7l-1 8 10-12h-7Z",
  auto_awesome: "M10 4q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6m-3-3h6",
  smart_toy: "M12 2v5M9 2h6M4 7h16v13H4zM1 11v5m22-5v5M9 11v1m6-1v1m-5 4h4",
  diversity_1: team,
  diversity_3: team,
  potted_plant: "M6 14h12l-2 8H8ZM12 14Q1 13 2 4q10 1 10 10ZM12 12Q12 2 22 2q0 9-10 10Z",
  school: "M1 9 12 3l11 6-11 6ZM5 12v6q7 5 14 0v-6M22 10v8",
};

export function MaterialIcon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg aria-hidden="true" className={className} width="1em" height="1em" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
