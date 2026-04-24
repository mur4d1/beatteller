#![no_std]

use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, String, Vec};

// NFT Metadata
#[contracttype]
#[derive(Clone)]
pub struct BeatNFT {
    pub beat_id: u32,
    pub title: String,
    pub producer: String,
    pub owner: Address,
    pub price: i128,
    pub royalty_percentage: u32,
}

// Storage Keys
#[contracttype]
pub enum DataKey {
    NFT(u32),           // beat_id -> BeatNFT
    Owner(u32),         // beat_id -> Address
    TotalSupply,        // Total number of NFTs minted
    MarketplaceFee,     // Marketplace fee percentage
}

#[contract]
pub struct BeattellarNFTContract;

#[contractimpl]
impl BeattellarNFTContract {
    /// Initialize contract with marketplace fee
    pub fn initialize(env: Env, marketplace_fee: u32) {
        env.storage().instance().set(&DataKey::TotalSupply, &0u32);
        env.storage().instance().set(&DataKey::MarketplaceFee, &marketplace_fee);
    }

    /// Mint a new Beat NFT
    pub fn mint(
        env: Env,
        beat_id: u32,
        title: String,
        producer: String,
        owner: Address,
        price: i128,
        royalty_percentage: u32,
    ) -> BeatNFT {
        // Verify owner signature
        owner.require_auth();

        // Check if NFT already exists
        if env.storage().instance().has(&DataKey::NFT(beat_id)) {
            panic!("NFT already exists");
        }

        // Create NFT
        let nft = BeatNFT {
            beat_id,
            title: title.clone(),
            producer: producer.clone(),
            owner: owner.clone(),
            price,
            royalty_percentage,
        };

        // Store NFT
        env.storage().instance().set(&DataKey::NFT(beat_id), &nft);
        env.storage().instance().set(&DataKey::Owner(beat_id), &owner);

        // Increment total supply
        let mut total_supply: u32 = env
            .storage()
            .instance()
            .get(&DataKey::TotalSupply)
            .unwrap_or(0);
        total_supply += 1;
        env.storage().instance().set(&DataKey::TotalSupply, &total_supply);

        nft
    }

    /// Transfer NFT to new owner
    pub fn transfer(env: Env, beat_id: u32, from: Address, to: Address) {
        // Verify from signature
        from.require_auth();

        // Get NFT
        let mut nft: BeatNFT = env
            .storage()
            .instance()
            .get(&DataKey::NFT(beat_id))
            .expect("NFT not found");

        // Verify ownership
        if nft.owner != from {
            panic!("Not the owner");
        }

        // Update owner
        nft.owner = to.clone();
        env.storage().instance().set(&DataKey::NFT(beat_id), &nft);
        env.storage().instance().set(&DataKey::Owner(beat_id), &to);
    }

    /// Buy NFT (with royalty distribution)
    pub fn buy(env: Env, beat_id: u32, buyer: Address, payment: i128) {
        // Verify buyer signature
        buyer.require_auth();

        // Get NFT
        let mut nft: BeatNFT = env
            .storage()
            .instance()
            .get(&DataKey::NFT(beat_id))
            .expect("NFT not found");

        // Check payment amount
        if payment < nft.price {
            panic!("Insufficient payment");
        }

        // Calculate fees
        let marketplace_fee: u32 = env
            .storage()
            .instance()
            .get(&DataKey::MarketplaceFee)
            .unwrap_or(5);
        
        let marketplace_amount = (nft.price * marketplace_fee as i128) / 100;
        let royalty_amount = (nft.price * nft.royalty_percentage as i128) / 100;
        let seller_amount = nft.price - marketplace_amount - royalty_amount;

        // Update owner
        let previous_owner = nft.owner.clone();
        nft.owner = buyer.clone();
        env.storage().instance().set(&DataKey::NFT(beat_id), &nft);
        env.storage().instance().set(&DataKey::Owner(beat_id), &buyer);

        // Note: Actual payment distribution would be handled by the frontend
        // This is a simplified version for demonstration
    }

    /// Get NFT details
    pub fn get_nft(env: Env, beat_id: u32) -> BeatNFT {
        env.storage()
            .instance()
            .get(&DataKey::NFT(beat_id))
            .expect("NFT not found")
    }

    /// Get NFT owner
    pub fn get_owner(env: Env, beat_id: u32) -> Address {
        env.storage()
            .instance()
            .get(&DataKey::Owner(beat_id))
            .expect("NFT not found")
    }

    /// Get total supply
    pub fn get_total_supply(env: Env) -> u32 {
        env.storage()
            .instance()
            .get(&DataKey::TotalSupply)
            .unwrap_or(0)
    }

    /// Update NFT price
    pub fn update_price(env: Env, beat_id: u32, owner: Address, new_price: i128) {
        // Verify owner signature
        owner.require_auth();

        // Get NFT
        let mut nft: BeatNFT = env
            .storage()
            .instance()
            .get(&DataKey::NFT(beat_id))
            .expect("NFT not found");

        // Verify ownership
        if nft.owner != owner {
            panic!("Not the owner");
        }

        // Update price
        nft.price = new_price;
        env.storage().instance().set(&DataKey::NFT(beat_id), &nft);
    }

    /// Get all NFTs owned by an address
    pub fn get_owned_nfts(env: Env, owner: Address) -> Vec<u32> {
        let total_supply: u32 = env
            .storage()
            .instance()
            .get(&DataKey::TotalSupply)
            .unwrap_or(0);

        let mut owned_nfts = Vec::new(&env);

        for beat_id in 1..=total_supply {
            if let Some(nft_owner) = env.storage().instance().get::<DataKey, Address>(&DataKey::Owner(beat_id)) {
                if nft_owner == owner {
                    owned_nfts.push_back(beat_id);
                }
            }
        }

        owned_nfts
    }
}

#[cfg(test)]
mod test;
