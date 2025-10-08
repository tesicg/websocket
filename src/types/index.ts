export interface User {
    id: number
    name: string
    status: 'online' | 'offline'
}

export interface Profile {
    name: string
    role: string
    description: string
}

export interface DatabaseState {
    profile: Profile
    users: User[]
}
