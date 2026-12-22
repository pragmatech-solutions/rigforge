type PageHeadingProps = { title: string; description?: string };

export function PageHeading({ title, description }: PageHeadingProps) {
	return (
		<div className="mb-8 max-w-2xl">
			<h1 className="heading text-3xl text-balance sm:text-4xl">{title}</h1>
			{description ? (
				<p className="mt-3 text-muted-foreground">{description}</p>
			) : null}
		</div>
	);
}
