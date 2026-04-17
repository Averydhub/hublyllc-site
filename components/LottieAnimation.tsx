"use client";

import Lottie from "lottie-react";
import type { LottieComponentProps } from "lottie-react";

export type LottieAnimationProps = LottieComponentProps;

export function LottieAnimation(props: LottieAnimationProps) {
  return <Lottie {...props} />;
}

export type { LottieRef, LottieRefCurrentProps } from "lottie-react";
