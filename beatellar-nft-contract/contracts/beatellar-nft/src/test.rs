#![cfg(test)]

use super::*;
use soroban_sdk::{testutils::Address as _, Address, Env, String};

#[test]
fn test_mint_nft() {
    let env = Env::default();
    let contract_id = env.register_contract(None, BeattellarNFTContract);
    let client = BeattellarNFTContractClient::new(&env, &contract_id);

    // Initialize contract
    client.initialize(&5);

    // Create test addresses
    let owner = Address::generate(&env);

    // Mint NFT
    let nft = client.mint(
        &1,
        &String::from_str(&env, "Midnight Dreams"),
        &String::from_str(&env, "DJ Stellar"),
        &owner,
        &50_0000000, // 50 XLM (7 decimals)
        &10,
    );

    assert_eq!(nft.beat_id, 1);
    assert_eq!(nft.owner, owner);
    assert_eq!(client.get_total_supply(), 1);
}

#[test]
fn test_transfer_nft() {
    let env = Env::default();
    let contract_id = env.register_contract(None, BeattellarNFTContract);
    let client = BeattellarNFTContractClient::new(&env, &contract_id);

    client.initialize(&5);

    let owner = Address::generate(&env);
    let new_owner = Address::generate(&env);

    // Mint NFT
    client.mint(
        &1,
        &String::from_str(&env, "Cosmic Flow"),
        &String::from_str(&env, "BeatMaker X"),
        &owner,
        &50_0000000,
        &10,
    );

    // Transfer NFT
    env.mock_all_auths();
    client.transfer(&1, &owner, &new_owner);

    // Verify new owner
    let nft = client.get_nft(&1);
    assert_eq!(nft.owner, new_owner);
}

#[test]
#[should_panic(expected = "NFT already exists")]
fn test_duplicate_mint() {
    let env = Env::default();
    let contract_id = env.register_contract(None, BeattellarNFTContract);
    let client = BeattellarNFTContractClient::new(&env, &contract_id);

    client.initialize(&5);

    let owner = Address::generate(&env);

    // Mint first NFT
    client.mint(
        &1,
        &String::from_str(&env, "Beat 1"),
        &String::from_str(&env, "Producer"),
        &owner,
        &50_0000000,
        &10,
    );

    // Try to mint duplicate - should panic
    client.mint(
        &1,
        &String::from_str(&env, "Beat 1 Duplicate"),
        &String::from_str(&env, "Producer"),
        &owner,
        &50_0000000,
        &10,
    );
}
