import archive from "../../projects_data.json";
import type { Language } from "./LanguageContext";

type Project = typeof archive[number];

function nova(zh: boolean): Project {
  const stages = zh ? [
    ["第 1–2 周","四位女孩列出生活中的麻烦，比较谁受影响、多久发生一次。她们选中了饭后忘戴牙套的问题。"],
    ["第 3–5 周","团队分析竞品，收到学生问卷 104 份、家长问卷 37 份。80% 的学生选择午饭后最容易忘戴，89% 在校不能自由使用手机。她们决定让提醒脱离手机运行。"],
    ["第 6–9 周","团队做出可运行的网页 App，设计红外感应、计时、振动提醒和蓝牙同步流程。感应准确度、提醒可靠性和自动同步仍待实测。"],
    ["第 10–12 周","从主控、电池和外壳的报价算起，对照家长能接受的价格估算利润与首批销量，把调研、演示和销售渠道写进商业计划书。"],
    ["MEC/YMEC","初赛辅导 2 小时，晋级后集训 8 小时。四位成员向评委解释为什么需要硬件、谁愿意付费，以及哪些功能仍需验证。"],
  ] : [
    ["Weeks 1–2","Four girls compared the frequency and impact of everyday frustrations. They chose a familiar one, forgetting to put retainers back in after meals."],
    ["Weeks 3–5","104 students and 37 parents responded. 80% of students picked lunchtime as the easiest time to forget. With 89% facing school phone restrictions, reminders needed to work without a phone."],
    ["Weeks 6–9","They built a working web app and designed an infrared sensor, timer, vibration alert and Bluetooth workflow. Sensor accuracy, reminder reliability and automatic syncing still need testing."],
    ["Weeks 10–12","They compared component quotes with what parents would pay, estimated margins and initial sales, and wrote a business plan covering research, demos and distribution."],
    ["MEC/YMEC","Two hours of coaching and eight more after qualifying helped the team explain the hardware, likely buyers and remaining tests."],
  ];
  return {
    id:"nova-grin", title:"Nova Grin", team:"Nova Plane", term:"incubator", cat:"tool",
    img:"/images/manual/6-4.jpg", no:{t:"MEC/YMEC",d:"01"},
    termLabel:zh ? "孵化实验室" : "Youth Incubator", chip:zh ? "中国区冠军" : "China winner",
    subtitle:zh ? "智能牙套盒与佩戴记录 App" : "Smart retainer case and tracking app",
    tagline:zh ? "怎样让在校不能用手机的同学，也能按时戴回牙套？" : "How can students remember their retainers without using phones at school?",
    lede:zh ? "从 141 份问卷到一只会提醒的牙套盒，看看 Nova Plane 的 12 周。" : "Inside Nova Plane’s 12 weeks of research, design and business planning.",
    rows:stages.map(([k,v],i)=>({k,v,hi:i===4})), slogan:zh ? "Nova Plane · MEC/YMEC 中国区冠军" : "Nova Plane · First place at MEC/YMEC China",
  };
}

const summaries: Record<string,string[]> = {
  p1:["Ban Tong","Family communication","Fearless Pioneers","Send a quiet invitation to make up.","The team mapped common family arguments and designed a two-way button for reconnecting after a disagreement."],
  p2:["Study Egg","Learning","Fried Egg","What if homework apps gave hints instead of answers?","Students photograph a question and get prompts to work through it. The team designed around study planning and overreliance on answer apps."],
  p3:["Racing Adventures","Racing","Windbreakers","Draw your own track.","A player survey informed a racing game that combines custom courses with role-playing adventures."],
  p4:["My New Craft","Sandbox","","A tougher sandbox for experienced players.","Paper sketches became a pixel world with building, exploration and a collection of fantasy monsters."],
  p5:["Safety Guard","Personal safety","Mixed Signals","Ask for help discreetly while walking alone.","The prototype brings emergency contacts, a simulated incoming call and a one-tap alarm together."],
  p6:["FitKids","Fitness","","A workout tracker designed by kids for kids.","The team sketched screens and designed instant feedback for peers. Families are invited to test the app as the team plans a wristband and distribution."],
  p7:["Fire Football","Football","Team Seven","A football game built in two days.","Young players can control each team member and experiment with characters, passing and shooting."],
  p8:["PUDMO","Parkour","","Meet endangered animals on the run.","The creators drew their own characters and turned animal facts into quiz challenges along a parkour course."],
  p9:["SightAid","Accessibility","SightAid","Find the elevator, then navigate around obstacles.","The team prototyped two modes in Coze so visually impaired users can switch between searching and navigation."],
  w1:["Ban Tong","Family coaching","","Coaching families through conflict.","Market research led the team to design an AI coach that helps teens and parents communicate without taking sides."],
  w2:["AI Mystery Box","Companionship","Mengxue","Unbox a companion who remembers you.","A physical collectible unlocks a virtual character. The team explored feasibility, customer demand and revenue models."],
  w3:["Voyd Explorer","Drawing","","Build a drawing habit in ten minutes a day.","A visual skill tree guides learners from lines and perspective to more advanced drawing techniques through daily practice."],
  w4:["Debate Masters","Debate","Fearless Warriors","Find an English debate partner anytime.","Five students built a demo with six match formats, AI opponents and feedback on grammar and logic. They recruited beta testers and demonstrated the platform live."],
  w5:["Qingluan QL","Entertainment","","A business model for an artist-friendly agency.","The proposal combines AI and AR stages, transparent financial reporting and artist protections to rethink concert costs and contracts."],
};

export function projectsFor(lang: Language) {
  const zh = lang === "zh";
  return [nova(zh), ...archive.map((p): Project => {
    if (zh) return p;
    if (!summaries[p.id]) return p;
    const [title,chip,team,tagline,lede] = summaries[p.id];
    const season = p.term === "2026s1" ? "Summer" : "Winter";
    return {...p,title,chip,team,tagline,lede,subtitle:chip,rows:[],slogan:"",
      no:{...p.no,t:season},termLabel:season+" 2026 Innovathon"};
  })];
}

export const incubationUpdates: Record<string, Record<Language,string>> = {
  p6:{zh:"团队邀请家庭试用运动记录 App，规划配套手环与上市渠道。",en:"Family testing · Wristband planning"},
  w4:{zh:"五位学员招募内测用户，在发布会上现场演示 AI 英语辩论平台。",en:"Beta recruitment · Live demo"},
};
