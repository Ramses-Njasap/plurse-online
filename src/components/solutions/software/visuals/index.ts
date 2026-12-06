// src/components/solution-pages/visuals/index.ts
// Maps the `visual` keys in the content files to their components.

import type { ComponentType } from "react";
import type { VisualKey } from "@/data/solutions/software/types";
import { DashboardVisual, PeriodVisual, RankedVisual } from "./AnalyticsVisuals";
import { ListingVisual, ProfileVisual, ReviewsVisual } from "./VisibilityVisuals";
import { ChannelsVisual, SourcesVisual, CampaignVisual, PlacementsVisual, CreatorVisual } from "./MarketingVisuals";
import { RulesVisual, FlowVisual, ActivityVisual, PipelineVisual } from "./AutomationVisuals";

export const VISUALS: Record<VisualKey, ComponentType> = {
    "analytics.dashboard": DashboardVisual,
    "analytics.period": PeriodVisual,
    "analytics.ranked": RankedVisual,
    "visibility.listing": ListingVisual,
    "visibility.profile": ProfileVisual,
    "visibility.reviews": ReviewsVisual,
    "marketing.channels": ChannelsVisual,
    "marketing.sources": SourcesVisual,
    "marketing.campaign": CampaignVisual,
    "marketing.placements": PlacementsVisual,
    "marketing.creator": CreatorVisual,
    "automation.rules": RulesVisual,
    "automation.flow": FlowVisual,
    "automation.activity": ActivityVisual,
    "automation.pipeline": PipelineVisual,
};