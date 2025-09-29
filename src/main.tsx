import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {SessionProvider} from "@/SessionProvider.tsx";
import {createUser} from "@/lib/utils.ts";
import Layout from "@/layout.tsx";
const user = createUser()
const { userId, name, avatar} = user
createRoot(document.getElementById('root')!).render(
        <SessionProvider userId={userId} userName={name} avatar={avatar}>
            <Layout>
                <App />
            </Layout>
        </SessionProvider>
)
