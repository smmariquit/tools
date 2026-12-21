// Server-rendered stand-in for the client calculator, so the static HTML has
// the page's h1 and a short intro before JavaScript runs.
export default function ToolFallback({
	name,
	description,
}: {
	name: string;
	description?: string | null;
}) {
	return (
		<div className="page-header" style={{ marginBottom: "24px" }}>
			<h1 className="page-title">{name}</h1>
			{description && <p className="page-subtitle">{description}</p>}
		</div>
	);
}
