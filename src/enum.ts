enum ProfessionAction {
  doctor = 'treat',
  teacher = 'teach'
}

for (let [key, value] of Object.entries(ProfessionAction)) {
  console.log(key, value)
}