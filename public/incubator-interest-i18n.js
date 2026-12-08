(function () {
  const language = document.cookie.split(';').map(s => s.trim()).find(s => s.startsWith('language='))?.slice(9) || 'en';
  if (language === 'zh') return;

  document.documentElement.lang = 'en';
  const translations = {
    '孵化课兴趣登记｜未知边界': 'Incubator Interest Form | BoundaryUnknown',
    '← 返回孵化课': '← Back to Incubator',
    '从孩子的想法开始。': 'Start with their idea.',
    '告诉我们孩子想做什么、已经尝试过什么，以及希望获得怎样的支持。想法还不成熟也没关系，我们会据此安排后续沟通。': 'Tell us what your child wants to create, what they have already tried, and what support they are looking for. An early idea is welcome. We will follow up to learn more.',
    '由家长填写': 'For parents',
    '兴趣登记，不代表正式报名': 'Interest form, not enrollment',
    '填写内容': 'FORM SECTIONS',
    '孩子和项目': 'Child & project',
    '经验与期待': 'Experience & goals',
    '组队与联系': 'Team & contact',
    '项目可以是一个产品、游戏、频道、活动，也可以是孩子一直想解决的问题。': 'A project could be a product, game, channel, event, or a problem your child wants to solve.',
    '先了解孩子现在在哪里。不需要写一份完整的项目计划。': 'Tell us where your child is now. No formal project plan is needed.',
    '孩子目前的年级': "Your child's current grade",
    '请选择年级': 'Select a grade',
    'Grade 7（初一）': 'Grade 7 (Junior High 1)',
    'Grade 8（初二）': 'Grade 8 (Junior High 2)',
    'Grade 9（初三）': 'Grade 9 (Junior High 3)',
    'Grade 10（高一）': 'Grade 10 (Senior High 1)',
    'Grade 11（高二）': 'Grade 11 (Senior High 2)',
    'Grade 12（高三）': 'Grade 12 (Senior High 3)',
    '其他': 'Other',
    '孩子有没有想做的项目或方向？': 'Does your child have a project or direction in mind?',
    '有具体项目': 'A specific project',
    '有大致方向': 'A general direction',
    '有几个想法，还没决定': 'A few ideas, still deciding',
    '暂时没有': 'Not yet',
    '如果有，孩子想做什么？': 'If so, what would they like to create?',
    '选填': 'Optional',
    '想做的东西、想给谁使用，或想解决什么问题，写几句话即可。': 'A few sentences about what it is, who it is for, or what problem it solves are enough.',
    '孩子目前为这个想法做过什么？': 'What has your child done with this idea so far?',
    '可以多选；“还没开始”不能与其他选项同时选择。': 'Select all that apply. “Not started” cannot be combined with other options.',
    '还没开始': 'Not started yet',
    '查过资料或类似产品': 'Researched the topic or similar products',
    '问过可能的使用者': 'Spoken with potential users',
    '做过草图或方案': 'Made sketches or a plan',
    '做过原型或作品': 'Built a prototype or project',
    '给别人试用过': 'Let others try it',
    '孩子以前做过哪些项目或作品？': 'What projects or creations has your child made before?',
    '例如游戏、视频、写作、编程或社团项目；没有可以留空。': 'For example, games, videos, writing, coding, or school projects. Leave blank if none.',
    '帮助我们理解孩子需要怎样的项目支持。': 'Help us understand the support your child is looking for.',
    '孩子使用 AI 的情况': "Your child's experience with AI",
    '没用过': 'Has not used AI',
    '偶尔提问或生成内容': 'Occasionally asks questions or generates content',
    '用 AI 辅助完成过作品': 'Has used AI to make something',
    '主动用 AI 推进项目': 'Uses AI independently to move a project forward',
    '用过哪些 AI 工具？做过什么？': 'Which AI tools have they used, and for what?',
    '您希望孩子参加孵化课获得什么？': 'What do you hope your child gains from the incubator?',
    '请按重要程度排序，最重要的放在最上面。可拖动选项，或点击右侧按钮调整。': 'Rank these goals by importance, with the most important at the top. Drag an item or use the arrow buttons.',
    '学习如何使用 AI': 'Learn how to use AI',
    '培养商业思维': 'Develop business thinking',
    '产出自己的作品': 'Create their own work',
    '锻炼团队协作': 'Practice teamwork',
    '为比赛或升学做准备': 'Prepare for competitions or school applications',
    '其他（自填）': 'Other (please specify)',
    '最后留下联系方式，我们再一起聊聊项目是否适合孵化。': 'Leave your contact details so we can discuss the right next step.',
    '孩子目前有一起做项目的伙伴吗？': 'Does your child already have teammates?',
    '有，已有组队成员': 'Yes, they have teammates',
    '没有，希望组队': 'No, but they would like teammates',
    '没有，倾向独立完成': 'No, they prefer to work independently',
    '还没决定': 'Not decided yet',
    '现有组队成员姓名': 'Current teammates’ names',
    '如果知道，也可以写下他们是否确定参加。': 'If known, please also say whether they plan to join.',
    '希望和什么样的同伴组队？': 'What kind of teammates would they like?',
    '还有什么想让我们知道的？': 'Anything else you would like us to know?',
    '例如孩子的兴趣、学习习惯、目前遇到的困难，或您对课程的期待。': "For example, your child's interests, learning habits, challenges, or your expectations.",
    '家长称呼': 'Parent or guardian name',
    '联系方式': 'Contact details',
    '请填写方便联系的手机号或微信号。': 'Please provide a phone number or WeChat ID where we can reach you.',
    '提交的信息仅用于了解孩子的情况和联系您；孩子的项目内容不会公开。': "We will use this information to understand your child's interests and contact you. Their project details will not be made public.",
    '提交兴趣登记 →': 'Submit interest form →',
    '请选择孩子的年级': 'Please select a grade',
    '请选择一项': 'Please select an option',
    '请填写家长称呼': 'Please enter your name',
    '请填写联系方式': 'Please enter your contact details',
    '还有必填题没有完成': 'Please complete the required questions',
    '正在提交…': 'Submitting…',
    '提交暂时失败，请稍后重试': 'Submission is unavailable. Please try again shortly.',
    '提交失败，请稍后重试': 'Submission failed. Please try again shortly.',
    '登记成功': 'Form submitted',
    '感谢填写！我们会根据登记信息与您联系。': 'Thank you. We will contact you using the details you provided.',
    '返回孵化课页面 →': 'Back to Incubator →',
    '例如：想做一个帮助同学规划运动的工具……': 'For example: a tool that helps classmates plan exercise…',
    '分享一两个孩子做过的东西……': 'Tell us about one or two things your child has made…',
    '例如：用 AI 画角色、写代码……': 'For example: used AI to design characters or write code…',
    '如有其他目标，请在这里填写；没有可留空': 'Add another goal here, or leave blank',
    '例如：小明、小雨（均已确认）': 'For example: Alex and Sam (both confirmed)',
    '可以写兴趣方向、想一起做的事或合作方式': 'Interests, project ideas, or preferred ways to work together',
    '如何称呼您？': 'How should we address you?',
    '手机号或微信号': 'Phone number or WeChat ID'
  };

  for (const option of document.querySelectorAll('#grade option')) {
    if (!option.hasAttribute('value')) option.value = option.textContent.trim();
  }

  function translate(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (['SCRIPT', 'STYLE'].includes(node.parentElement?.tagName)) continue;
      const original = node.textContent.trim();
      if (translations[original]) node.textContent = node.textContent.replace(original, translations[original]);
    }
    for (const element of root.querySelectorAll?.('[placeholder], [aria-label]') || []) {
      for (const attribute of ['placeholder', 'aria-label']) {
        const original = element.getAttribute(attribute);
        if (!original) continue;
        let translated = translations[original];
        if (!translated && (original.startsWith('上移') || original.startsWith('下移'))) {
          const item = original.slice(2);
          translated = (original.startsWith('上移') ? 'Move up: ' : 'Move down: ') + (translations[item] || item);
        }
        if (translated) element.setAttribute(attribute, translated);
      }
    }
  }

  document.title = translations[document.title] || document.title;
  translate(document.body);
  new MutationObserver(() => translate(document.body)).observe(document.body, { childList: true, subtree: true, characterData: true });
})();
