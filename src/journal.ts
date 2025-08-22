import * as fs from 'fs'
// Считывание данных из журнала доступа сервера Apache.
fs.readFile(
 '/var/log/apache2/access_log',
 {encoding: 'utf8'},
 (error, data) => {
 if (error) {
 console.error('error reading!', error)
 return
 }
 console.info('success reading!', data)
 }
)
// Параллельное записывание данных в тот же журнал доступа.
fs.appendFile(
 '/var/log/apache2/access_log',
 'New access log entry',
 error => {
 if (error) {
 console.error('error writing!', error)
 }
 })