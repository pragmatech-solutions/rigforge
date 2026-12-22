const computerTower = (
	<>
		<rect x="52" y="14" width="96" height="120" rx="5" fill="#F4F7F5" />
		<rect x="60" y="22" width="66" height="96" rx="3" fill="#CFE0D7" />
		<path d="M134 26v8M134 44v66" />
		<path d="M62 134v5M138 134v5" strokeWidth="6" />
	</>
);

export const housingIllustrations = {
	cases: (
		<>
			{computerTower}
			<path d="M60 92h66" />
			<circle cx="93" cy="106" r="7" />
		</>
	),
	prebuilts: (
		<>
			{computerTower}
			<rect x="66" y="28" width="46" height="56" rx="2" fill="#0B5C45" />
			<circle cx="86" cy="44" r="11" fill="#F4F7F5" />
			<circle cx="86" cy="44" r="3" fill="#D07A3E" />
			<path d="M103 32v24M108 32v24" stroke="#F4F7F5" />
			<rect x="66" y="66" width="56" height="16" rx="2" fill="#D07A3E" />
			<circle cx="80" cy="74" r="5" fill="#F4F7F5" />
			<circle cx="100" cy="74" r="5" fill="#F4F7F5" />
			<rect x="66" y="96" width="34" height="18" rx="2" fill="#F4F7F5" />
		</>
	),
	'power-supplies': (
		<>
			<rect x="38" y="38" width="98" height="76" rx="5" fill="#F4F7F5" />
			<circle cx="80" cy="76" r="28" fill="#0B5C45" />
			<circle cx="80" cy="76" r="18" stroke="#F4F7F5" />
			<circle cx="80" cy="76" r="7" fill="#D07A3E" />
			<path d="M118 52v48" />
			<path
				d="M136 62c18 0 12-18 30-18M136 76h32M136 90c18 0 12 18 30 18"
				stroke="#D07A3E"
				strokeWidth="4"
			/>
		</>
	),
	desks: (
		<>
			<rect x="22" y="60" width="156" height="11" rx="3" fill="#0B5C45" />
			<path d="M42 71v56M158 71v56M30 127h24M146 127h24" strokeWidth="5" />
			<rect x="72" y="24" width="56" height="28" rx="3" fill="#F4F7F5" />
			<path d="M100 52v8" />
			<path d="M62 71v9h76v-9" stroke="#D07A3E" />
		</>
	),
	chairs: (
		<>
			<path d="M78 18h44l6 62H72z" fill="#0B5C45" />
			<path d="M88 28h24v12H88z" fill="#D07A3E" />
			<rect x="64" y="80" width="72" height="14" rx="6" fill="#F4F7F5" />
			<path d="M60 62v20M140 62v20M52 62h16M132 62h16" strokeWidth="4" />
			<path
				d="M100 94v22M100 116l-32 12M100 116l32 12M100 116v14"
				strokeWidth="4"
			/>
			<path d="M68 132h.1M132 132h.1M100 135h.1" strokeWidth="8" />
		</>
	),
};
