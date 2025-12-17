// Mock API responses
const mockDelay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

const mockData = {
    users: [
        { id: 1, name: 'Alice', email: 'alice@example.com' },
        { id: 2, name: 'Bob', email: 'bob@example.com' },
        { id: 3, name: 'Charlie', email: 'charlie@example.com' }
    ],
    posts: [
        { id: 1, title: 'First Post', content: 'Hello World' },
        { id: 2, title: 'Second Post', content: 'React is great' }
    ]
};

export const fetchUsers = async () => {
    await mockDelay();
    return mockData.users;
};

export const fetchUserById = async (id) => {
    await mockDelay();
    return mockData.users.find(user => user.id === id);
};

export const fetchPosts = async () => {
    await mockDelay();
    return mockData.posts;
};

export const createUser = async (userData) => {
    await mockDelay();
    const newUser = { id: Date.now(), ...userData };
    mockData.users.push(newUser);
    return newUser;
};

export const updateUser = async (id, userData) => {
    await mockDelay();
    const user = mockData.users.find(u => u.id === id);
    if (user) Object.assign(user, userData);
    return user;
};

export const deleteUser = async (id) => {
    await mockDelay();
    mockData.users = mockData.users.filter(u => u.id !== id);
    return { success: true };
};