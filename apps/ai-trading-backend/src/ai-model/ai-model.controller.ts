import { Controller, Get, Post, Body, Patch, Param, Delete, Put, Query } from '@nestjs/common';
import { AiModelService } from './ai-model.service.js';
import { AIProviderDTO, UpdateAIProviderDto } from './dto/ai-provider.dto.js';
import { Roles } from '../portfolio/dto/auth/decorators/roles.decorator.js';
import { UserType } from '../users/entities/user.entity.js';
import { CurrentUser } from '../portfolio/dto/auth/decorators/current-user.decorator.js';
import { ReqUser } from '../types/current-user.type.js';
import { CreateAiModelPricingDto } from './dto/ai-model.dto.js';

@Controller('ai-model')
export class AiModelController {
  constructor(private readonly aiModelService: AiModelService) { }

  @Roles(UserType.ADMIN)
  @Post("/provider")
  create(@Body() dto: AIProviderDTO) {
    return this.aiModelService.create(dto);
  }

  @Roles(UserType.ADMIN)
  @Put("/provider")
  update(@Body() dto: UpdateAIProviderDto) {
    return this.aiModelService.update(dto)
  }

  @Get("/provider")
  findAll(@CurrentUser() user: ReqUser) {
    return this.aiModelService.findAll(user.user_type);
  }

  @Roles(UserType.ADMIN)
  @Post("/pricing")
  createPricing(@Body() dto: CreateAiModelPricingDto) {
    return this.aiModelService.createPricing(dto);
  }

  @Roles(UserType.ADMIN)
  @Get("/pricing/:ai_model_id")
  getPricing(
    @Param("ai_model_id") ai_model_id: string,
    @Query("latest") latest: boolean
  ) {
    return this.aiModelService.getAIModelPricing(ai_model_id, latest ?? false);
  }
}
