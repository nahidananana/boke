import type { FriendLink, FriendsPageConfig } from "../types/friendsConfig";

// 可以在src/content/spec/friends.md中编写友链页面下方的自定义内容

// 友链页面配置
export const friendsPageConfig: FriendsPageConfig = {
	// 页面标题，如果留空则使用 i18n 中的翻译
	title: "",

	// 页面描述文本，如果留空则使用 i18n 中的翻译
	description: "",

	// 是否显示底部自定义内容（friends.mdx 中的内容）
	showCustomContent: true,

	// 是否显示评论区，需要先在commentConfig.ts启用评论系统
	showComment: true,

	// 是否开启随机排序配置，如果开启，就会忽略权重，构建时进行一次随机排序
	randomizeSort: false,
};

// 友链配置
export const friendsConfig: FriendLink[] = [
	{
		title: "旅叶知微",
		imgurl:
			"https://www.nahidafes.com/assets/images/main-pc.png",
		desc: "官方纳西妲生日会网站，提供纳西妲生日会的相关信息和活动内容。",
		siteurl: "https://www.nahidafes.com/",
		tags: ["nana"],
		weight: 1027, // 权重，数字越大排序越靠前
		enabled: true, // 是否启用
	},
	{
		title: "星光的图库",
		imgurl: "https://1027.ccwu.cc/file/nana/1792750646735_1792750587993.webp",
		desc: "一个照片仓库",
		siteurl: "https://nahidanana.de5.net/",
		tags: ["pictor"],
		weight: 9,
		enabled: true,
	},
	{
		title: "Astro",
		imgurl: "https://avatars.githubusercontent.com/u/44914786?v=4&s=640",
		desc: "The web framework for content-driven websites. ⭐️ Star to support our work!",
		siteurl: "https://github.com/withastro/astro",
		tags: ["Framework"],
		weight: 8,
		enabled: false,
	},
	{
		title: "GitHub",
		imgurl: "https://github.com/CuteLeaf.png",
		desc: "我的 GitHub 主页，分享项目与代码。",
		siteurl: "https://github.com/nahidananana",
		tags: ["GitHub"],
		weight: 7,
		enabled: true,
	},
];

// 获取启用的友链并进行排序
export const getEnabledFriends = (): FriendLink[] => {
	const friends = friendsConfig.filter((friend) => friend.enabled);

	if (friendsPageConfig.randomizeSort) {
		return friends.sort(() => Math.random() - 0.5);
	}

	return friends.sort((a, b) => b.weight - a.weight);
};
