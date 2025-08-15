import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "~/components/ui/card";
import { getEmployeeByID } from "~/api/employee/api";
import type { Route } from "./+types/page";
import { format } from "date-fns";

export async function loader({ params }: Route.LoaderArgs) {
  return await getEmployeeByID({ id: params.id });
}

export async function clientLoader({ serverLoader }: Route.ClientLoaderArgs) {
  return serverLoader();
}

clientLoader.hydrate = true;

export default function Page({ loaderData }: Route.ComponentProps) {
  const user = loaderData.data;

  const DataRow = ({ label, value }: { label: string; value: string | undefined }) => {
    if (!value) return null;
    return (
      <div className="flex items-center justify-between py-2 border-b last:border-b-0 border-border fade-in-up">
        <span className="text-muted-foreground font-medium">{label}</span>
        <span className="text-card-foreground font-semibold">{value}</span>
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-8">
      <Card className="w-full max-w-2xl border-border shadow-lg pulse-glow fade-in-up">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-primary">Profil Pengguna</CardTitle>
          <CardDescription className="text-md text-muted-foreground">Informasi lengkap tentang pengguna.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-primary border-b pb-2 border-border">Informasi Dasar</h3>
            <DataRow label="Nama Lengkap" value={user?.name} />
            <DataRow label="Email" value={user?.email} />
            <DataRow label="Posisi" value={user?.position} />
            <DataRow label="Telepon" value={user?.phone} />
          </div>

          {user?.division && (
            <div className="mt-6 space-y-4">
              <h3 className="text-xl font-bold text-primary border-b pb-2 border-border">Divisi</h3>
              <DataRow label="Nama Divisi" value={user?.division.name} />
              <DataRow label="ID Divisi" value={user?.division.id} />
              {/* Menampilkan Division ID yang opsional */}
              <DataRow label="ID Divisi (Opsional)" value={user?.divisionId} />
            </div>
          )}

          <div className="mt-6 space-y-4">
            <h3 className="text-xl font-bold text-primary border-b pb-2 border-border">Detail Waktu</h3>
            <DataRow label="Dibuat Pada" value={user?.createdAt ? format(new Date(user?.createdAt), "dd MMMM yyyy, HH:mm:ss") : "N/A"} />
            <DataRow label="Diperbarui Pada" value={user?.updatedAt ? format(new Date(user?.updatedAt), "dd MMMM yyyy, HH:mm:ss") : "N/A"} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
