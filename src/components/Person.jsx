export default function Person({
	name = "Shivam",
	age = 28,
	occupation = "Software Developer",
	email = "shivam@example.com",
}) {
	return (
		<article className="person-card">
			<h2>{name}</h2>
			<p>Age: {age}</p>
			<p>Occupation: {occupation}</p>
			<p>
				Email: <a href={`mailto:${email}`}>{email}</a>
			</p>
		</article>
	);
}
