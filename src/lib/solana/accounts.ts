import type { Address } from "@solana/kit";
import {
  getAddressEncoder,
  getProgramDerivedAddress,
  getU32Encoder,
  getU64Encoder,
  getUtf8Encoder,
} from "@solana/kit";

import {
  findGlobalConfigPda,
  findPlatformVaultPda,
} from "@GestLabs2-0/pactum-config";
import {
  findClientPda,
  findCoreConfigPda,
  findJudgePda,
  findMarketplacePda,
  findProviderPda,
  findUserMainPda,
  PACTUM_CORE_PROGRAM_ADDRESS,
} from "@GestLabs2-0/pactum-core";
import {
  findDisputePda,
  findJuryBoardPda,
  findJuryPoolPda,
} from "@GestLabs2-0/pactum-disputes";
import {
  findEscrowConfigPda,
  findEscrowVaultPda,
  PACTUM_ESCROW_PROGRAM_ADDRESS,
} from "@GestLabs2-0/pactum-escrow";
import {
  findConfigPda,
  findJudgeStakeVaultPda,
} from "@GestLabs2-0/pactum-treasury";
import {
  ASSOCIATED_TOKEN_PROGRAM_ID,
  TOKEN_PROGRAM_ID,
} from "@/shared/constants";

const addressEncoder = getAddressEncoder();
const u32Encoder = getU32Encoder();
const u64Encoder = getU64Encoder();
const utf8Encoder = getUtf8Encoder();

export async function getAssociatedTokenAddress(
  owner: Address,
  mint: Address,
): Promise<Address> {
  const [ata] = await getProgramDerivedAddress({
    programAddress: ASSOCIATED_TOKEN_PROGRAM_ID,
    seeds: [
      addressEncoder.encode(owner),
      addressEncoder.encode(TOKEN_PROGRAM_ID),
      addressEncoder.encode(mint),
    ],
  });
  return ata;
}

export async function findOfferPda(
  provider: Address,
  offerId: number,
): Promise<Address> {
  const [pda] = await getProgramDerivedAddress({
    programAddress: PACTUM_CORE_PROGRAM_ADDRESS,
    seeds: [
      utf8Encoder.encode("offer"),
      addressEncoder.encode(provider),
      u32Encoder.encode(offerId),
    ],
  });
  return pda;
}

export async function findAgreementPda(
  offer: Address,
  client: Address,
  nonce: bigint | number,
): Promise<Address> {
  const [pda] = await getProgramDerivedAddress({
    programAddress: PACTUM_ESCROW_PROGRAM_ADDRESS,
    seeds: [
      utf8Encoder.encode("agreement"),
      addressEncoder.encode(offer),
      addressEncoder.encode(client),
      u64Encoder.encode(BigInt(nonce)),
    ],
  });
  return pda;
}

export function toFixedBytes32(input: string): Uint8Array {
  const bytes = new Uint8Array(32);
  const cleaned = input.replace(/^0x/i, "").replace(/^sha256:/i, "");
  if (/^[0-9a-fA-F]{64}$/.test(cleaned)) {
    for (let i = 0; i < 32; i += 1) {
      bytes[i] = Number.parseInt(cleaned.slice(i * 2, i * 2 + 2), 16);
    }
    return bytes;
  }
  const encoded = new TextEncoder().encode(input);
  bytes.set(encoded.slice(0, 32));
  return bytes;
}

export {
  findClientPda,
  findConfigPda,
  findCoreConfigPda,
  findDisputePda,
  findEscrowConfigPda,
  findEscrowVaultPda,
  findGlobalConfigPda,
  findJudgePda,
  findJudgeStakeVaultPda,
  findJuryBoardPda,
  findJuryPoolPda,
  findMarketplacePda,
  findPlatformVaultPda,
  findProviderPda,
  findUserMainPda,
};
