interface Props {
  params: {
    "id-category": string;
    "slug-category": string;
  };
}

export default async function CategoyByPage({ params }: Props) {
  const resolvedParams = await params;

  return (
    <div className="flex flex-col items-center justify-center">
      <h1 className="">Category {resolvedParams["slug-category"]}</h1>
    </div>
  );
}
