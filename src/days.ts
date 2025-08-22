import { get } from "http"

type Weekday = 'Mon' | 'Tue'| 'Wed' | 'Thu' | 'Fri'
type Day = Weekday | undefined
function getNextDay(w: Weekday): Day {
 switch (w) {
 case 'Mon': return 'Tue'
 case 'Wed': return 'Thu'
 }
}

console.log(getNextDay('Wed'))