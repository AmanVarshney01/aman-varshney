// PlayStation Game Library and PS App snapshot. Trophy progress includes add-ons.
export const updated = '2026-12-28'
export const level = 138

function game(
	platform: 'PS5' | 'PS4',
	title: string,
	lastPlayed: string,
	trophies: [progress: number, gold: number, silver: number, bronze: number] | null,
	hours?: number
) {
	if (!trophies) return { platform, title, lastPlayed, hours, trophies: null }
	const [progress, gold, silver, bronze] = trophies
	return {
		platform,
		title,
		lastPlayed,
		hours,
		trophies: { progress, gold, silver, bronze, total: gold + silver + bronze }
	}
}

export const games = [
	game('PS5', '007 First Light', '2026-12-27', [22, 0, 2, 11], 10),
	game('PS5', 'Resident Evil Requiem', '2026-12-27', [45, 0, 0, 32], 18),
	game('PS5', 'Grand Theft Auto VI', '2026-12-23', [48, 1, 0, 28], 166),
	game('PS5', 'Astro Bot', '2026-12-21', [2, 0, 0, 2]),
	game('PS5', 'Battlefield 6', '2026-11-17', [17, 1, 1, 6]),
	game('PS5', 'Horizon Forbidden West', '2026-11-17', [0, 0, 0, 0]),
	game('PS5', 'Alan Wake 2', '2026-11-15', [23, 0, 0, 21]),
	game('PS5', 'Helldivers 2', '2026-11-13', [67, 1, 8, 21]),
	game('PS5', 'Kingdom Come: Deliverance II', '2026-10-28', [35, 1, 6, 22]),
	game('PS5', 'Mafia: The Old Country', '2026-10-25', [2, 0, 0, 2]),
	// The PS App lists Modern Warfare II separately. The library omits the installment.
	game('PS5', 'Call of Duty', '2026-10-19', null),
	game('PS5', 'Hunt: Showdown 1896', '2026-10-15', [0, 0, 0, 0]),
	game('PS5', 'F1 25', '2026-10-10', [1, 0, 0, 1]),
	game('PS5', 'Astroneer', '2026-09-11', [1, 0, 0, 1]),
	game('PS5', "Astro's Playroom", '2026-09-11', [13, 0, 2, 8]),
	game('PS5', 'PAW Patrol World', '2026-09-09', [10, 0, 1, 5]),
	game('PS5', 'Grand Theft Auto V', '2026-09-07', [2, 0, 0, 3]),
	game('PS5', 'Dying Light 2: Stay Human', '2026-08-05', [3, 0, 0, 3]),
	game('PS5', 'Pacific Drive', '2026-08-05', [0, 0, 0, 0]),
	game('PS5', 'Alan Wake Remastered', '2026-08-05', [39, 0, 2, 30]),
	game('PS5', 'Star Wars Outlaws', '2026-08-02', [0, 0, 0, 0]),
	game('PS5', "Death Stranding Director's Cut", '2026-07-24', [57, 0, 1, 38]),
	game('PS5', 'art of rally', '2026-07-19', [1, 0, 0, 1]),
	game('PS5', 'Dead by Daylight', '2026-07-17', [1, 0, 1, 0]),
	game('PS5', "Assassin's Creed Mirage", '2026-07-16', [34, 1, 3, 17]),
	game('PS5', 'Call of Duty: Modern Warfare III', '2026-07-12', [11, 1, 0, 2]),
	game('PS5', "Marvel's Spider-Man 2", '2026-07-08', [37, 1, 5, 10]),
	game('PS5', 'Dead Space', '2026-07-08', [2, 0, 0, 2]),
	game('PS5', 'The Crew Motorfest', '2026-07-07', [7, 0, 0, 5]),
	game('PS5', 'Horizon Zero Dawn Remastered', '2026-07-06', [2, 0, 0, 2]),
	game('PS5', 'Microsoft Flight Simulator 2024', '2026-07-05', [1, 0, 0, 1]),
	game('PS5', 'Returnal', '2026-07-04', [1, 0, 0, 1]),
	game('PS5', 'Construction Simulator', '2026-07-04', [0, 0, 0, 0]),
	game('PS5', 'Kingdom Come: Deliverance', '2026-07-04', [26, 1, 6, 14]),
	game('PS5', 'God of War Ragnarök', '2026-06-27', [55, 3, 7, 14]),
	game('PS5', 'Warhammer 40,000: Darktide', '2026-06-27', [1, 0, 0, 1]),
	game('PS5', 'Uncharted: Legacy of Thieves Collection', '2026-06-26', [9, 0, 0, 13]),
	game('PS5', 'Ratchet & Clank: Rift Apart', '2026-06-26', [0, 0, 0, 0]),
	game('PS5', 'Aimlabs', '2026-06-23', [7, 0, 0, 3]),
	game('PS5', 'Cyberpunk 2077', '2026-06-23', [1, 0, 0, 1]),
	game('PS5', 'Farming Simulator 25', '2026-06-17', [0, 0, 0, 0]),
	game('PS5', 'DOOM Eternal', '2026-06-17', [0, 0, 0, 0]),
	game('PS5', 'The Pedestrian', '2026-06-16', [0, 0, 0, 0]),
	game('PS5', 'The Last of Us Part II Remastered', '2026-06-15', [28, 1, 8, 6]),
	game('PS5', 'Overcooked! All You Can Eat', '2026-06-10', [2, 0, 0, 2]),
	game('PS5', 'Sackboy: A Big Adventure', '2026-06-10', [2, 0, 0, 2]),
	game('PS5', 'The Last of Us Part I', '2026-06-02', [37, 2, 3, 8]),
	game('PS5', 'Riders Republic', '2026-05-27', [0, 0, 0, 0]),
	game('PS4', 'Red Dead Redemption 2', '2026-11-17', [1, 0, 0, 1]),
	game('PS4', 'Sekiro: Shadows Die Twice', '2026-08-02', [54, 1, 7, 15]),
	game('PS4', 'Detroit: Become Human', '2026-07-14', [50, 1, 1, 26]),
	game('PS4', "Assassin's Creed Unity", '2026-06-30', [1, 0, 0, 1]),
	game('PS4', 'God of War', '2026-06-11', [31, 1, 0, 16])
].sort((a, b) => b.lastPlayed.localeCompare(a.lastPlayed))

export const trophies = games.reduce(
	(sum, { trophies }) => {
		if (trophies) {
			sum.gold += trophies.gold
			sum.silver += trophies.silver
			sum.bronze += trophies.bronze
			sum.total += trophies.total
		}
		return sum
	},
	{ gold: 0, silver: 0, bronze: 0, total: 0 }
)
