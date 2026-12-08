const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()

const choices = {
  idea: new Set(['specific', 'direction', 'several', 'none']),
  ai: new Set(['none', 'occasional', 'work', 'project']),
  team: new Set(['existing', 'wanted', 'solo', 'undecided']),
  progress: new Set(['not_started', 'research', 'users', 'sketch', 'prototype', 'tested']),
  priorities: new Set(['learn_ai', 'business', 'work', 'teamwork', 'competition', 'other'])
}

function response(statusCode, body) {
  return {
    statusCode,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
    body: JSON.stringify(body)
  }
}

function clean(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function exactChoice(value, set) {
  return typeof value === 'string' && set.has(value)
}

function uniqueChoices(value, set) {
  return Array.isArray(value) && value.every(item => exactChoice(item, set)) && new Set(value).size === value.length
}

exports.main = async (event = {}) => {
  if (event.httpMethod !== 'POST') return response(405, { error: '仅支持提交登记' })

  try {
    const raw = event.isBase64Encoded
      ? Buffer.from(event.body || '', 'base64').toString('utf8')
      : event.body || ''
    if (Buffer.byteLength(raw, 'utf8') > 16000) return response(413, { error: '填写内容过长' })
    const data = JSON.parse(raw)
    if (!data || typeof data !== 'object' || Array.isArray(data)) return response(400, { error: '登记内容无效' })
    if (data.companyWebsite) return response(200, { ok: true })

    const grade = clean(data.grade, 30)
    const parentName = clean(data.parentName, 80)
    const contact = clean(data.contact, 100)
    const idea = data.idea
    const ai = data.ai
    const team = data.team
    const progress = data.progress
    const priorities = data.priorities

    if (!/^Grade (?:[1-9]|1[0-2])(?:（(?:初[一二三]|高[一二三])）)?$|^其他$/.test(grade) ||
        !parentName || parentName.length > 80 || !contact || !exactChoice(idea, choices.idea) ||
        !exactChoice(ai, choices.ai) || !exactChoice(team, choices.team) ||
        !uniqueChoices(progress, choices.progress) ||
        (idea !== 'none' && progress.length === 0) ||
        (progress.includes('not_started') && progress.length > 1) ||
        !uniqueChoices(priorities, choices.priorities) || priorities.length !== 6) {
      return response(400, { error: '请检查必填项和排序' })
    }

    const record = {
      grade,
      parentName,
      contact,
      idea,
      ideaText: idea === 'none' ? '' : clean(data.ideaText, 1200),
      progress: idea === 'none' ? [] : progress,
      pastProjects: clean(data.pastProjects, 1200),
      ai,
      aiText: ai === 'none' ? '' : clean(data.aiText, 400),
      priorities,
      priorityOther: clean(data.priorityOther, 400),
      team,
      teamNames: team === 'existing' ? clean(data.teamNames, 300) : '',
      teamWanted: team === 'wanted' ? clean(data.teamWanted, 600) : '',
      more: clean(data.more, 1200),
      source: 'website',
      followUpStatus: 'pending',
      createdAt: db.serverDate(),
      formVersion: 1
    }
    await db.collection('incubator_interests').add({ data: record })
    return response(200, { ok: true })
  } catch (error) {
    if (error instanceof SyntaxError) return response(400, { error: '登记内容格式有误' })
    console.error('孵化课登记提交失败', error)
    return response(500, { error: '提交暂时失败，请稍后重试' })
  }
}
