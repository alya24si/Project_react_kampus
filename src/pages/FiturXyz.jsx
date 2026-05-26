import PageHeader from "../components/PageHeader";

export default function FiturXyz() {
  return (
    <div className="p-6">
      
      <PageHeader
        title="Fitur XYZ"
      />

      <div className="mt-6 p-4 border rounded-lg shadow-sm">
        <h1 className="text-2xl font-bold mb-2">
          Ini halaman Fitur XYZ
        </h1>

        <p className="text-gray-600 mb-4">
          Selamat datang di halaman fitur XYZ.
        </p>

        <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Klik Saya
        </button>
      </div>

    </div>
  );
}