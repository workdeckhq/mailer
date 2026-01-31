export interface User {
  id: string
  email: string
  name: string
}

export interface EmailJobData {
  template: 'VERIFY_EMAIL' | 'RESET_PASSWORD'
  user: User
  url: string
}
