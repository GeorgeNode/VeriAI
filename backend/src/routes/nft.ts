import { Router } from 'express';
import { ContractController } from '@/controllers/ContractController';
import { asyncHandler } from '@/middleware/errorHandler';
import {
  validateNFTMinting,
  validateTokenId,
  validateEthereumAddress,
  validatePagination,
} from '@/middleware/validation';

const router = Router();
const contractController = new ContractController();

/**
 * @route   POST /api/nft/mint
 * @desc    Mint NFT for verified AI output
 * @access  Public
 */
router.post(
  '/mint',
  validateNFTMinting,
  asyncHandler(contractController.mintNFT)
);

/**
 * @route   GET /api/nft/:tokenId
 * @desc    Get NFT details by token ID
 * @access  Public
 */
router.get(
  '/:tokenId',
  validateTokenId,
  asyncHandler(contractController.getNFT)
);

/**
 * @route   GET /api/nft/user/:userAddress
 * @desc    Get user's NFTs
 * @access  Public
 */
router.get(
  '/user/:userAddress',
  validateEthereumAddress,
  validatePagination,
  asyncHandler(contractController.getUserNFTs)
);

/**
 * @route   GET /api/nft/stats
 * @desc    Get NFT statistics
 * @access  Public
 */
router.get(
  '/stats',
  asyncHandler(contractController.getStats)
);

export default router;
