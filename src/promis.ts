function appendAndRead(
 path: string,
 data: string
 cb: (error: Error | null, result: string | null) => void
) {
 appendFile(path, data, error => {
 if (error) {
 return cb(error, null)
 }
 readFile(path, (error, result) => {
 if (error) {
 return cb(error, null)
 }
 cb(null, result)
 })
 })
}



