/** Royalty-free photos from Unsplash (unsplash.com/license). Swap a `src` to change an image.
 * Keep `?w=1600…` on Unsplash links: the originals are so large that resizing them can time out. */
export type Media = { src: string; alt: string; credit: string; blur: string };

export const MEDIA = {
  heroPhone: {
    src: "https://images.unsplash.com/photo-1665327469486-c1d47eed44ae?w=1600&q=80&fm=jpg&fit=max",
    alt: "Creator sitting on a bed, recording with a phone on a ring light",
    credit: "Daria Trofimova",
    blur: "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAAAQAgCdASoKAAoAA4BaJYgCdADcpNlMWlwAAP6wxXL2CGnM4ftKine9BmoYRffMdu1CRHgxulcHdtxdgudfhPUnqAii99bNLUgAAA==",
  },
  setup: {
    src: "https://images.unsplash.com/photo-1770013413878-2530e2c3d82b?w=1600&q=80&fm=jpg&fit=max",
    alt: "Seller checking a parcel with a phone beside a laptop",
    credit: "Rifki Kurniawan",
    blur: "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAACwAQCdASoKAAoAA4BaJZgCdADYuRgAAP7rrY0ZEnBurr4nm1PXzeU04Angp8X2dE/oItMSJtbiTBDocHbhYZSfu0xHgFzYEqJZI7ceYAA=",
  },
  listing: {
    src: "https://images.unsplash.com/photo-1600428877878-1a0fd85beda8?w=1600&q=80&fm=jpg&fit=max",
    alt: "Serum bottle and rose quartz roller on a white surface",
    credit: "Viva Luna Studios",
    blur: "data:image/webp;base64,UklGRj4AAABXRUJQVlA4IDIAAACwAQCdASoKAAoAA4BaJZwAAtzrdxwAAP7x3I6Rtn6XjBEngoC8a8woT0TdRt8PiAAAAA==",
  },
  management: {
    src: "https://images.unsplash.com/photo-1449247666642-264389f5f5b1?w=1600&q=80&fm=jpg&fit=max",
    alt: "Shop owner packing a cardboard box on a table",
    credit: "Bench Accounting",
    blur: "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAADQAQCdASoKAAoAA4BaJZwC7ADcVe/QAAD+zxzkJNgZ/8a79DhrbKo9h/RGQVToswuX7Qat5u6LkyiahUHq9NqkCLdQNbcjMzDiz5P2MwZzXzGR2FkVAAAA",
  },
  creators: {
    src: "https://images.unsplash.com/photo-1758874384113-4059f76860c5?w=1600&q=80&fm=jpg&fit=max",
    alt: "Creator on a sofa recording a video on a phone",
    credit: "Vitaly Gariev",
    blur: "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAADwAQCdASoKAAoAA4BaJYgC7ACqLSJajwAA/tj+gYxiWKexiM3dYawN6+/oJY096wkjHwmTfbsx6Wqj+wQ3eAAA",
  },
  ads: {
    src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&q=80&fm=jpg&fit=max",
    alt: "Performance graphs on a dark dashboard",
    credit: "Luke Chesser",
    blur: "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAACQAQCdASoKAAoAA4BaJYwAAud7WCAA/ubSdASsmOFpVyFCkthdvlLwcRTXjwfBN+mff0LGkXgeAA==",
  },
  video: {
    src: "https://images.unsplash.com/photo-1683744319869-6a18d5966787?w=1600&q=80&fm=jpg&fit=max",
    alt: "Phone on a tripod filming a person",
    credit: "Alice Godoy",
    blur: "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAADwAQCdASoKAAoAA4BaJYgCdADhA36DDQAA/LPZFROeU1e7njfJ7k0B5eWGxO4QM8b4p6qWnvVVUNfVZugLXhj8afA5UllmJO9vA7Goa2WDpeAz8s5rgAAA",
  },
  live: {
    src: "https://images.unsplash.com/photo-1764162051229-7659f627b72e?w=1600&q=80&fm=jpg&fit=max",
    alt: "Phone on a tripod showing a live broadcast",
    credit: "Detail .co",
    blur: "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAAAQAgCdASoKAAoAA4BaJZQCdADds135HRegAOJ+WONoO4Uqp3eJDKJNfnMOIBppMZPltmnZo3RY3KV2RscQinxVgqHZwAAA",
  },
  analytics: {
    src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&q=80&fm=jpg&fit=max",
    alt: "Laptop showing an analytics report",
    credit: "Carlos Muza",
    blur: "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAAAwAgCdASoKAAoAA4BaJZQCdAEWPbOZl0MoAAD946vdGahXtjykdKO4nq3KTvStVvMJSxQhI/Q5hoA5+28eq6KOx6jll0heIAAAAA==",
  },
  aboutTeam: {
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=80&fm=jpg&fit=max",
    alt: "Team working together on laptops at a wooden table",
    credit: "Annie Spratt",
    blur: "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAACwAQCdASoKAAoAA4BaJZwAAlrbJJhQAP58PjrawYYm5i9cUBbOHvmKO5lLscZj9RtUs2Qh1vPPFPNRYlaFe7XBLz+QAA==",
  },
  aboutStudio: {
    src: "https://images.unsplash.com/photo-1653038417395-3015b6e5486b?w=1600&q=80&fm=jpg&fit=max",
    alt: "Phone mounted between two ring lights",
    credit: "Markus Winkler",
    blur: "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAADwAQCdASoKAAoAA4BaJZQC7ADZu1hycQAAziZE5TrJT4nu0QfERbWM7kRzlUJJaxKKLThNDLl4Mw4ZT9os8vaztUN6ioTvDcv48rcHGGBRQAAA",
  },
  aboutBoxes: {
    src: "https://images.unsplash.com/photo-1595246140625-573b715d11dc?w=1600&q=80&fm=jpg&fit=max",
    alt: "Two kraft product boxes on a tan background",
    credit: "Mildlee",
    blur: "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAADQAQCdASoKAAoAA4BaJZgCdAD0TPBW0AD+x2VAntTMoKE/xhTAFp+2cRPtPfu/Dq2uGvgP+/PAAA==",
  },
  beauty: {
    src: "https://images.unsplash.com/photo-1748543668676-ea8241cb3886?w=1600&q=80&fm=jpg&fit=max",
    alt: "Skincare gel in glass dishes with green leaves",
    credit: "ibnu ihza",
    blur: "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAADwAQCdASoKAAoAA4BaJagCdADbqyBmeAAA/vOChCDzdr0WJqM/H5a/B2NRiQZje3YHCndx27WVKTqNj3kAAcz9X4+/5oYAnh2zu9mAAAA=",
  },
  fashion: {
    src: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80&fm=jpg&fit=max",
    alt: "Clothes on wooden hangers",
    credit: "Priscilla Du Preez",
    blur: "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAADwAQCdASoKAAoAA4BaJZQCdAD0rZhlzQAA/u/XiiUaotjXLZp4IYRY3KnZkNQemnrCW8WTrV/QAA==",
  },
  home: {
    src: "https://images.unsplash.com/photo-1556910602-38f53e68e15d?w=1600&q=80&fm=jpg&fit=max",
    alt: "Cookware on floating kitchen shelves",
    credit: "Dane Deaner",
    blur: "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAADQAQCdASoKAAoAA4BaJYwAApyRk093AAD+6uqUy1Z5ith5110z5VkPojrXWzaXgADwealXb1v2DPvO4k/wvXb50SxXFEaO2N9NRGvxJ10CnFx562P5AAAA",
  },
} satisfies Record<string, Media>;

export type MediaKey = keyof typeof MEDIA;
