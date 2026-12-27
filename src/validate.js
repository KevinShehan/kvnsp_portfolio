export const fields=[
  ['name','Your name',80,'text','Jane Smith'],
  ['email','Email address',254,'email','jane@example.com'],
  ['subject','Subject',120,'text','What can I help you with?'],
  ['message','Message',2000,'textarea','Tell me a little about your project or question.']
]
export function validate(key,value){
  const v=value.trim()
  if(!v)return 'Please fill in this field.'
  if(key!=='message'&&/[\r\n]/.test(value))return 'Use a single line.'
  if(key==='email'&&!/^[a-z0-9_+%'-]+(?:\.[a-z0-9_+%'-]+)*@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(v))return 'Enter an address like jane@example.com.'
  if(key==='email'&&v.indexOf('@')>64)return 'Check the part before @.'
  if(key==='name'&&!/\p{L}/u.test(v))return 'Include a letter in your name.'
  const min={name:2,subject:3,message:10}[key]
  if([...v].length<min)return 'Enter at least '+min+' characters.'
  if(value.length>fields.find(f=>f[0]===key)[2])return 'Please shorten this field.'
  return ''
}
