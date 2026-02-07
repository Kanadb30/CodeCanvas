import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import DocsContent from './DocsContent';

export default async function DocsPage() {
    const session = await getServerSession();

    if (!session) {
        redirect('/admin/login');
    }

    return <DocsContent />;
}
