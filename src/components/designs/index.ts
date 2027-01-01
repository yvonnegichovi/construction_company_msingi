import type { ComponentType } from "react";

import { BronzeFrame } from "./bronze-frame";
import { CutCorner } from "./cut-corner";
import { DrawingSheet } from "./drawing-sheet";
import { NightSite } from "./night-site";
import { OpenPlan } from "./open-plan";
import { ProjectIndex } from "./project-index";
import { PublicWorks } from "./public-works";
import { QuoteFirst } from "./quote-first";
import { SiteBoard } from "./site-board";

export const designPages: Record<string, ComponentType> = {
  "night-site": NightSite,
  "cut-corner": CutCorner,
  "bronze-frame": BronzeFrame,
  "open-plan": OpenPlan,
  "public-works": PublicWorks,
  "quote-first": QuoteFirst,
  "project-index": ProjectIndex,
  "drawing-sheet": DrawingSheet,
  "site-board": SiteBoard,
};
