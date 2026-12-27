// Self-contained classic script so the downloaded Read page also works from disk.
document.querySelectorAll('.chat7[data-example]').forEach(demo => {
  const el = selector => demo.querySelector(selector)
  const control = op => el('[data-op="' + op + '"]')
  const field = el('input[aria-label="Message draft"]')
  const heading = el('[data-page]')
  const replies = { Mali: 'Lunch today?', Ben: 'Are you free?' }
  const example = demo.dataset.example
  const shared = () => el('[value=shared]').checked
  const colorFor = name => shared() ? color : colors[name] ?? 'Cream'
  let pages, listDrafts, pageDrafts, drafts, sent, color, colors, preview, topic
  function showCode() {
    const mode = topic === 'alert' ? el('.alert7 input:checked').value
      : topic === 'color' ? el('.scope7 input:checked').value
      : drafts === pageDrafts ? 'page' : 'list'
    for (const panel of demo.querySelectorAll('[data-code]')) {
      panel.hidden = panel.dataset.code !== mode
    }
  }
  function updateMarkers() {
    const owners = Object.keys(replies).filter(name => drafts[name])
    el('.layers7').querySelectorAll('div').forEach(row => {
      const name = row.firstChild.textContent
      const keeps = drafts === listDrafts ? name === 'Chats' && owners.length : owners.includes(name)
      row.querySelector('.draftMark7').hidden = !keeps
    })
  }
  const top = () => pages.at(-1)
  const sender = () => pages.includes('Ben') && !pages.includes('Mali') ? 'Mali' : 'Ben'

  function render(action, focus = true) {
    const page = top()
    const inChat = Object.hasOwn(replies, page)
    const picking = page === 'Background'
    const who = picking ? pages.at(-2) : page
    if (example === 'all') {
      el('.store7').hidden = picking
      el('.scope7').hidden = !picking
    }
    showCode()
    heading.textContent = page
    control('back').disabled = pages.length === 1
    control('picker').hidden = !inChat
    el('.inbox7').hidden = page !== 'Chats'
    el('.room7').hidden = !inChat
    el('.picker7').hidden = page !== 'Background'
    if (!inChat) field.value = ''
    if (inChat) {
      el('.bubble7').textContent = replies[page]
      el('.sent7').hidden = !sent[page]
      el('.sent7').textContent = sent[page] || ''
      field.value = drafts[page] || ''
      el('button[type=submit]').disabled = !field.value.trim()
    }
    el('.screen7').dataset.tint = picking ? preview : inChat ? colorFor(page) : 'Cream'
    el('.picker7 strong').textContent = shared() ? 'All chats · Preview' : who + ' · Preview'
    const location = shared() ? 'One shared color' : 'Separate colors'
    const link = picking ? ' · Route.background(' + (who === 'Mali' ? 1 : 2) + ')' : ''
    el('.colors7').textContent = location + ' · Mali (1) ' + colorFor('Mali') + ' · Ben (2) ' + colorFor('Ben') + link
    for (const name of Object.keys(replies)) {
      control(name).querySelector('small').textContent =
        example === 'color' ? 'Background · ' + colorFor(name) : replies[name]
    }
    for (const tone of ['Cream', 'Mint']) {
      control(tone).setAttribute('aria-pressed', String(preview === tone))
    }
    const bothOpen = pages.includes('Mali') && pages.includes('Ben')
    const from = sender()
    control('alert').disabled = bothOpen
    control('alert').querySelector('span').textContent = bothOpen ? 'Notification opened' : 'Open ' + from + '’s notification'
    control('alert').querySelector('small').textContent = bothOpen ? 'Go Back to try the other option.' : from + ' · ' + replies[from]
    el('.layers7').replaceChildren(...pages.slice().reverse().map((name, i) => {
      const row = document.createElement('div')
      const tag = document.createElement('span')
      tag.textContent = i === 0 ? 'Visible' : name === 'Chats' ? 'Root' : 'Underneath'
      const marker = document.createElement('b')
      marker.className = 'draftMark7'
      marker.textContent = 'Draft'
      row.append(name, marker, tag)
      return row
    }))
    updateMarkers()
    const next = pages.at(-2)
    el('.status7').textContent = action + ' ' + (next ? 'Back will show ' + next + '.' : 'Chats is the starting page.')
    if (focus) heading.focus({ preventScroll: true })
  }

  function reset(focus) {
    pages = ['Chats']
    listDrafts = {}
    pageDrafts = {}
    const local = el('[value=page]')
    local.checked = local.defaultChecked
    el('[value=list]').checked = !local.defaultChecked
    drafts = local.checked ? pageDrafts : listDrafts
    sent = {}
    color = preview = 'Cream'
    colors = {}
    topic = example === 'all' ? 'draft' : example
    el('[value=shared]').checked = true
    field.value = ''
    el('.sent7').textContent = ''
    el('[value=push]').checked = true
    render('One page.', focus)
  }

  el('.alert7 fieldset').addEventListener('click', () => {
    topic = 'alert'
    showCode()
  })
  el('.alert7 fieldset').addEventListener('change', () => {
    topic = 'alert'
    showCode()
  })
  el('.scope7').addEventListener('change', () => {
    topic = 'color'
    if (top() === 'Background') preview = colorFor(pages.at(-2))
    render(shared() ? 'One color for all chats.' : 'Each person has a separate color.', false)
  })
  el('.store7').addEventListener('click', () => {
    topic = 'draft'
    showCode()
  })
  el('.store7').addEventListener('change', () => {
    topic = 'draft'
    const target = el('[value=page]').checked ? pageDrafts : listDrafts
    if (drafts === target) return
    // Move drafts belonging to open chats, including any hidden by Background.
    for (const name of pages.filter(name => Object.hasOwn(replies, name))) {
      if (drafts[name]) target[name] = drafts[name]
      delete drafts[name]
    }
    drafts = target
    render(drafts === pageDrafts ? 'Each chat page holds its draft.' : 'Chats holds drafts separately for each person.', false)
  })
  field.addEventListener('input', () => {
    drafts[top()] = field.value
    updateMarkers()
    el('button[type=submit]').disabled = !field.value.trim()
  })
  el('form').addEventListener('submit', event => {
    event.preventDefault()
    if (!field.value.trim()) return
    sent[top()] = field.value
    delete drafts[top()]
    delete listDrafts[top()]
    render('Sent to ' + top() + ' in this demo.', false)
    field.focus()
  })
  demo.addEventListener('click', event => {
    const button = event.target.closest('[data-op]')
    if (!button || button.disabled) return
    const op = button.dataset.op
    switch (op) {
      case 'reset': reset(true); return
      case 'Mali': case 'Ben':
        pages.push(op)
        render('Push · Opened ' + op + '.')
        break
      case 'picker':
        if (example === 'all') topic = 'color'
        preview = colorFor(top())
        pages.push('Background')
        render('Push · Opened Background.')
        break
      case 'Cream': case 'Mint':
        preview = op
        render('Previewing ' + op + '.', false)
        break
      case 'save': case 'cancel': case 'back': {
        if (pages.length === 1) return
        if (op === 'save') {
          if (shared()) color = preview
          else colors[pages.at(-2)] = preview
        }
        const removed = pages.pop()
        const lost = pageDrafts[removed]
        delete pageDrafts[removed]
        if (lost) render(removed + '’s page and its draft were removed.')
        else if (listDrafts[removed]) render('Chats kept ' + removed + '’s draft.')
        else if (removed === 'Background' && drafts[top()]) render(top() + ' stayed on the stack with its draft.')
        else render('Pop · Removed ' + removed + '.')
        break
      }
      case 'alert': {
        topic = 'alert'
        const from = sender()
        if (el('[value=replace]').checked) {
          for (const name of pages) delete pageDrafts[name]
          pages = ['Chats', from]
          render('Replaced pages above Chats with ' + from + '.')
        } else {
          pages.push(from)
          render('Push · Added ' + from + ' on top.')
        }
        break
      }
    }
  })
  reset(false)
  el('.static7').hidden = true
  el('.live7').hidden = false
})

document.querySelectorAll('.register7').forEach(demo => {
  const el = s => demo.querySelector(s)
  const name = el('[data-step=Name] input'), color = el('select')
  const extra = el('[data-extra]'), avatar = el('[data-step=Avatar] select')
  const steps = () => extra.checked ? ['Start','Name','Avatar','Color','Review'] : ['Start','Name','Color','Review']
  const next = el('[data-next]'), back = el('[data-return]')
  let index = 0, result = ''
  const single = () => el('[value=one]').checked
  const edit = el('[data-edit]')
  function updateCode(editing = false) {
    el('[data-code=edit]').hidden = !editing
    el('[data-code=one]').hidden = editing || !single()
    el('[data-code=all]').hidden = editing || single()
  }
  el('.pop7').onchange = () => updateCode()
  const profile = () => [name.value.trim(), ...(extra.checked ? [avatar.value] : []), color.value].join(' · ')
  function render(focus = true) {
    const screens = steps()
    const page = screens[index]

    demo.querySelectorAll('[data-review-path]').forEach(node=>node.textContent='['+screens.slice(1).join(', ')+']')
    el('[data-color-path]').textContent='['+screens.slice(1,-1).join(', ') + ']'
    const heading = el('[data-page]')
    heading.textContent = page
    edit.hidden = page !== 'Review'
    el('[data-step="Start"]').textContent = result || 'No profile yet.'
    el('[data-step="Review"]').textContent = 'Check your profile · ' + profile()
    demo.querySelectorAll('[data-step]').forEach(step => step.hidden = step.dataset.step !== page)
    next.textContent = ({Start:'Start registration', Review:'Register', Color:'Review'})[page] || 'Next'
    if (result && !index) next.textContent = 'Try again from Review'
    next.disabled = index === 1 && !name.value.trim()
    back.disabled = !index
    el('.layers7').replaceChildren(...screens.slice(0,index+1).reverse().map((label,i)=>{
      const row = document.createElement('div'), tag = document.createElement('span')
      tag.textContent = i === 0 ? 'Visible' : label === 'Start' ? 'Root' : 'Underneath'
      row.append(label,tag)
      return row
    }))
    el('.status7').textContent = (result ? result + ' · ' : '') +
      'Path = [' + screens.slice(1,index+1).join(', ') + ']'
    updateCode()
    if (focus) (index === 1 ? name : heading).focus({preventScroll:true})
  }
  edit.onclick = () => {
    const path = steps().slice(1, index + 1)
    if (path.at(-1) !== 'Review') return
    const i = path.lastIndexOf('Name')
    if (i === -1) return
    const kept = path.slice(0, i + 1)
    index = kept.length
    render()
    el('[data-trace]').textContent = '[' + path.join(', ') + '] → [' + kept.join(', ') + ']. ' +
      (extra.checked ? 'Removing only two would leave Avatar.' : 'Now try adding Avatar.')
    updateCode(true)
    name.select()
  }
  extra.onchange = () => {
    render(false)
    el('[data-trace]').textContent = 'Try [' + steps().slice(1).join(', ') + '] → [Name].'
    updateCode(true)
  }
  name.oninput = () => next.disabled = !name.value.trim()
  back.onclick = () => { if (index) index--; render() }
  next.onclick = () => {
    if (steps()[index] === 'Review') {
      result = 'Registered · ' + profile()
      index = single() ? index - 1 : 0
    } else if (result && !index) index = steps().length - 1
    else index++
    render()
  }
  el('[data-clear]').onclick = () => {
    index = 0
    result = name.value = ''
    color.selectedIndex = avatar.selectedIndex = 0
    extra.checked = false
    el('[value=one]').checked = true
    render()
  }
  el('.static7').hidden = true
  el('.live7').hidden = false
  render(false)
})
