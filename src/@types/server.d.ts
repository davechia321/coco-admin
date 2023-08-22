interface Collection {
    address: string
    owner: string
    isLazyMint: boolean
    fee: number
    error: string
    url: string
    category: number[]
    chainId: number
    hide: boolean
    metadata: {
        name: string
        description: string
        image: string
        coverImage: string
        links: {
            name: string
            link: string
        }[]
    }
    created: number
    verified: {
        status:  string,
        reason: string
    }
}

interface CollectionData {
    address: string
    items: number
    owners: number
    volume: number
    floor: number
    bestoffer: number
}

interface NFTItem {
    nftCollection: string
    id: string
    owner: string
}


interface NFTMetaData {
    nftCollection: string
    id: string
    reacts?: (string)[]
    views?: number
    name: string
    description: string
    image: string
    externalSite: string
    attributes: Attribute[]
    updatedBlockNum?: Number
    error?: string
}

interface Bid {
	bidder: string
	price: number
	acceptedToken: string
	quantity?: number
	startTime?: number
	expiredTime: number
	created?: Number
}

interface NFTMarketData {
    nftCollection: string
    id: string
    acceptedToken: string
    price: string
    owner: string
    expiredTime: number
    bidders?: Bid[]
    updatedBlockNum?: number
}

interface Prices {
    address: string
    name: string
    symbol: string
    decimals: number
    icon: string
    usd: number
    jpy: number
    eur: number
}
interface Alert {
    _id: String
	title: String
	from: String
	content: String
	created: Number
	status: String
}

interface PaylableTokens {
    name: string
    symbol: string
    decimals: number
    icon: string
    address: string
    usd?: number
    jpy?: number
    eur?: number
    isNative?: boolean
    internalLimit?: number
}

interface NFTSearchResult {
    nftCollection: string
    _id: string
    tokenid: string
    reacts?: (string)[]
    views?: number
    name: string
    description: string
    image: string
    coverImage: string
    externalSite?: string
    attributes: Attribute[]
    updatedBlockNum?: Number
    error?: string
    acceptedToken: string
    price: number
    owner: string
    expiredTime: number
    bidders?: Bid[]    
    bidders?: Bid[]
    pick: boolean
    hide: boolean
}

interface Category {
    key: string
    category: string
}

interface ActivityParam {
    key: string
    value: string
}
interface Activity {
    nftCollection: string
    id: string
    owner: string
    type: string
    params: ActivityParam[]
    check?: boolean
    txHash?: string
}

declare interface ServerResponse {
    result?: any
    error?: number
}

declare interface ResultType {
    err: string
    result: string
}

interface StoreType {
    updated:        number
    loading?:       boolean
    darkMode:       boolean
    currentAccountMail:    string
    token:          string
    logined:        boolean
	lasttime:		number
}

declare interface UserDataObject {
    name: string
    email: string
    phone: string
    password: string
    address: string
    privatekey: string
    bio: string
    twitter: string
    instagram: string
    link: string
    avatar_img: string
    banner_img: string
    created: number
    lasttime: number
    verified?: {
        status: string
        reason: string
    }
    allow?: {
        status: boolean
        reason: string
    }
    balances?: [Balance]
    metamask?: Boolean
}


declare interface Balance {
    name: string
    symbol: string
    address: String
    balance: string
    decimals: number
    icon: string
}
interface useStoreTypes extends StoreType {
    update(payload: { [key: string]: string | number | boolean | PendingTypes | TxTypes | CoinTypes })
    call(url: string, params?: any, headerParams?: any): Promise<ServerResponse | null>
}

declare module 'react-notifications';