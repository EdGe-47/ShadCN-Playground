import { AvatarCircles } from "@/components/ui/avatar-circles"

const AvatarGroup = () => {
	return (
		<AvatarCircles
			className="flex gap-4"
			numPeople={98}
			avatarUrls={[
				{
					imageUrl: "https://avatars.githubusercontent.com/u/16860528",
					profileUrl: "https://github.com/dillionverma",
				},
				{
					imageUrl: "https://avatars.githubusercontent.com/u/16860528",
					profileUrl: "https://github.com/dillionverma",
				},
			]}
		/>
	)
}

export default AvatarGroup