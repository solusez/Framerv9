var __dai_window=typeof window!=="undefined"?window:undefined;var __dai_navigator=typeof __dai_window!=="undefined"?navigator:undefined;

// http-url:https://framerusercontent.com/modules/r5ol09GQgQNfwvxMMmHR/8ekn5wG1Cy7cW6JODcr5/Irn3FdZVi.js
import { jsx as _jsx5, jsxs as _jsxs4 } from "react/jsx-runtime";
import { addFonts as addFonts3, addPropertyControls as addPropertyControls5, ComponentViewportProvider, ControlType as ControlType8, cx as cx3, forwardLoader, getFonts, SmartComponentScopedContainer, useComponentViewport as useComponentViewport3, useLocaleInfo as useLocaleInfo3, useVariantState as useVariantState3, withCSS as withCSS3, withFX as withFX2 } from "./_framer-runtime.js";
import { LayoutGroup as LayoutGroup4, motion as motion4, MotionConfigContext as MotionConfigContext3 } from "framer-motion";
import * as React5 from "react";
import { useRef as useRef7 } from "react";

// http-url:https://framerusercontent.com/modules/lRDHiNWNVWmE0lqtoVHP/7qT0r3So12155VV5Jq5x/Video.js
import { jsx as _jsx } from "react/jsx-runtime";
import { addPropertyControls, ControlType as ControlType4, useIsInCurrentNavigationTarget as useIsInCurrentNavigationTarget2, RenderTarget as RenderTarget3 } from "./_framer-runtime.js";
import { isMotionValue as isMotionValue2, useInView } from "framer-motion";

// http-url:https://framerusercontent.com/modules/VTUDdizacRHpwbkOamr7/AykinQJbgwl92LvMGZwu/constants.js
import { ControlType } from "./_framer-runtime.js";
var containerStyles = {
  position: "relative",
  width: "100%",
  height: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};
var emptyStateStyle = {
  ...containerStyles,
  borderRadius: 6,
  background: "rgba(136, 85, 255, 0.3)",
  color: "#85F",
  border: "1px dashed #85F",
  flexDirection: "column"
};
var defaultEvents = {
  onClick: {
    type: ControlType.EventHandler
  },
  onMouseEnter: {
    type: ControlType.EventHandler
  },
  onMouseLeave: {
    type: ControlType.EventHandler
  }
};
var fontSizeOptions = {
  type: ControlType.Number,
  title: "Font Size",
  min: 2,
  max: 200,
  step: 1,
  displayStepper: true
};
var fontControls = {
  font: {
    type: ControlType.Boolean,
    title: "Font",
    defaultValue: false,
    disabledTitle: "Default",
    enabledTitle: "Custom"
  },
  fontFamily: {
    type: ControlType.String,
    title: "Family",
    placeholder: "Inter",
    hidden: ({ font }) => !font
  },
  fontWeight: {
    type: ControlType.Enum,
    title: "Weight",
    options: [
      100,
      200,
      300,
      400,
      500,
      600,
      700,
      800,
      900
    ],
    optionTitles: [
      "Thin",
      "Extra-light",
      "Light",
      "Regular",
      "Medium",
      "Semi-bold",
      "Bold",
      "Extra-bold",
      "Black"
    ],
    hidden: ({ font }) => !font
  }
};

// http-url:https://framerusercontent.com/modules/D4TWeLfcxT6Tysr2BlYg/iZjmqdxVx1EOiM3k1FaW/useOnNavigationTargetChange.js
import { useIsInCurrentNavigationTarget } from "./_framer-runtime.js";
import { useEffect } from "react";
function useOnEnter(onEnter, enabled) {
  return useOnSpecificTargetChange(true, onEnter, enabled);
}
function useOnExit(onExit, enabled) {
  return useOnSpecificTargetChange(false, onExit, enabled);
}
function useOnSpecificTargetChange(goal, callback, enabled = true) {
  const isInTarget = useIsInCurrentNavigationTarget();
  useEffect(() => {
    if (enabled && isInTarget === goal)
      callback();
  }, [
    isInTarget
  ]);
}

// http-url:https://framerusercontent.com/modules/ExNgrA7EJTKUPpH6vIlN/eiOrSJ2Ab5M9jPCvVwUz/useConstant.js
import { useRef } from "react";

// http-url:https://framerusercontent.com/modules/D2Lz5CmnNVPZFFiZXalt/QaCzPbriZBfXWZIIycFI/colorFromToken.js
import { Color } from "./_framer-runtime.js";

// http-url:https://framerusercontent.com/modules/3mKFSGQqKHV82uOV1eBc/5fbRLvOpxZC0JOXugvwm/isMotionValue.js
import { MotionValue } from "./_framer-runtime.js";

// http-url:https://framerusercontent.com/modules/xDiQsqBGXzmMsv7AlEVy/uhunpMiNsbXxzjlXsg1y/useUniqueClassName.js
import * as React from "react";

// http-url:https://framerusercontent.com/modules/ETACN5BJyFTSo0VVDJfu/NHRqowOiXkF9UwOzczF7/variantUtils.js
import { ControlType as ControlType2 } from "./_framer-runtime.js";

// http-url:https://framerusercontent.com/modules/eMBrwoqQK7h6mEeGQUH8/GuplvPJVjmxpk9zqOTcb/isBrowser.js
import { useMemo } from "react";
var isBrowserSafari = () => {
  if (typeof __dai_navigator !== `undefined`) {
    const userAgent = __dai_navigator.userAgent.toLowerCase();
    const isSafari = (userAgent.indexOf("safari") > -1 || userAgent.indexOf("framermobile") > -1 || userAgent.indexOf("framerx") > -1) && userAgent.indexOf("chrome") < 0;
    return isSafari;
  } else
    return false;
};
var useIsBrowserSafari = () => useMemo(
  () => isBrowserSafari(),
  []
);

// http-url:https://framerusercontent.com/modules/v9AWX2URmiYsHf7GbctE/XxKAZ9KlhWqf5x1JMyyF/useOnChange.js
import { useEffect as useEffect3 } from "react";

// http-url:https://framerusercontent.com/modules/kNDwabfjDEb3vUxkQlZS/fSIr3AOAYbGlfSPgXpYu/useAutoMotionValue.js
import { useCallback, useEffect as useEffect4, useRef as useRef2 } from "react";
import { motionValue, animate, RenderTarget } from "./_framer-runtime.js";

// http-url:https://framerusercontent.com/modules/cuQH4dmpDnV8YK1mSgQX/KqRXqunFjE6ufhpc7ZRu/useFontControls.js
import { fontStore } from "./_framer-runtime.js";
import { useEffect as useEffect5 } from "react";

// http-url:https://framerusercontent.com/modules/afBE9Yx1W6bY5q32qPxe/m3q7puE2tbo1S2C0s0CT/useRenderTarget.js
import { useMemo as useMemo2 } from "react";
import { RenderTarget as RenderTarget2 } from "./_framer-runtime.js";
function useRenderTarget() {
  const currentRenderTarget = useMemo2(
    () => RenderTarget2.current(),
    []
  );
  return currentRenderTarget;
}
function useIsOnCanvas() {
  const onCanvas = useMemo2(
    () => RenderTarget2.current() === RenderTarget2.canvas,
    []
  );
  return onCanvas;
}

// http-url:https://framerusercontent.com/modules/zGkoP8tPDCkoBzMdt5uq/0zFSjxIYliHxrQQnryFX/useControlledState.js
import * as React2 from "react";

// http-url:https://framerusercontent.com/modules/5SM58HxZHxjjv7aLMOgQ/WXz9i6mVki0bBCrKdqB3/propUtils.js
import { useMemo as useMemo3 } from "react";
import { ControlType as ControlType3 } from "./_framer-runtime.js";
function useRadius(props) {
  const { borderRadius, isMixedBorderRadius, topLeftRadius, topRightRadius, bottomRightRadius, bottomLeftRadius } = props;
  const radiusValue = useMemo3(
    () => isMixedBorderRadius ? `${topLeftRadius}px ${topRightRadius}px ${bottomRightRadius}px ${bottomLeftRadius}px` : `${borderRadius}px`,
    [
      borderRadius,
      isMixedBorderRadius,
      topLeftRadius,
      topRightRadius,
      bottomRightRadius,
      bottomLeftRadius
    ]
  );
  return radiusValue;
}
var borderRadiusControl = {
  borderRadius: {
    title: "Radius",
    type: ControlType3.FusedNumber,
    toggleKey: "isMixedBorderRadius",
    toggleTitles: [
      "Radius",
      "Radius per corner"
    ],
    valueKeys: [
      "topLeftRadius",
      "topRightRadius",
      "bottomRightRadius",
      "bottomLeftRadius"
    ],
    valueLabels: [
      "TL",
      "TR",
      "BR",
      "BL"
    ],
    min: 0
  }
};
function usePadding(props) {
  const { padding, paddingPerSide, paddingTop, paddingRight, paddingBottom, paddingLeft } = props;
  const paddingValue = useMemo3(
    () => paddingPerSide ? `${paddingTop}px ${paddingRight}px ${paddingBottom}px ${paddingLeft}px` : padding,
    [
      padding,
      paddingPerSide,
      paddingTop,
      paddingRight,
      paddingBottom,
      paddingLeft
    ]
  );
  return paddingValue;
}
var paddingControl = {
  padding: {
    type: ControlType3.FusedNumber,
    toggleKey: "paddingPerSide",
    toggleTitles: [
      "Padding",
      "Padding per side"
    ],
    valueKeys: [
      "paddingTop",
      "paddingRight",
      "paddingBottom",
      "paddingLeft"
    ],
    valueLabels: [
      "T",
      "R",
      "B",
      "L"
    ],
    min: 0,
    title: "Padding"
  }
};

// http-url:https://framerusercontent.com/modules/lRDHiNWNVWmE0lqtoVHP/7qT0r3So12155VV5Jq5x/Video.js
import { memo, useCallback as useCallback2, useEffect as useEffect7, useMemo as useMemo4, useRef as useRef3, useState as useState3 } from "react";
var ObjectFitType;
(function(ObjectFitType2) {
  ObjectFitType2["Fill"] = "fill";
  ObjectFitType2["Contain"] = "contain";
  ObjectFitType2["Cover"] = "cover";
  ObjectFitType2["None"] = "none";
  ObjectFitType2["ScaleDown"] = "scale-down";
})(ObjectFitType || (ObjectFitType = {}));
var SrcType;
(function(SrcType2) {
  SrcType2["Video"] = "Upload";
  SrcType2["Url"] = "URL";
})(SrcType || (SrcType = {}));
var defaultVideo = "https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4";
function getProps(props) {
  const { width, height, topLeft, topRight, bottomRight, bottomLeft, id, children, ...rest } = props;
  return rest;
}
function Video(props) {
  const newProps = getProps(props);
  return /* @__PURE__ */ _jsx(VideoMemo, { ...newProps });
}
function usePlaybackControls(videoRef) {
  const isInCurrentNavigationTarget = useIsInCurrentNavigationTarget2();
  const requestingPlay = useRef3(false);
  const isPlayingRef = useRef3(false);
  const setProgress = useCallback2((rawProgress) => {
    if (!videoRef.current)
      return;
    const newProgress = (rawProgress === 1 ? 0.999 : rawProgress) * videoRef.current.duration;
    const isAlreadySet = Math.abs(videoRef.current.currentTime - newProgress) < 0.1;
    if (videoRef.current.duration > 0 && !isAlreadySet) {
      videoRef.current.currentTime = newProgress;
    }
  }, []);
  const play = useCallback2(() => {
    const video = videoRef.current;
    if (!video)
      return;
    video.preload = "auto";
    const isPlaying = video.currentTime > 0 && video.onplaying && !video.paused && !video.ended && video.readyState >= video.HAVE_CURRENT_DATA;
    if (!isPlaying && video && !requestingPlay.current && isInCurrentNavigationTarget) {
      requestingPlay.current = true;
      isPlayingRef.current = true;
      video.play().catch((e) => {
      }).finally(() => requestingPlay.current = false);
    }
  }, []);
  const pause = useCallback2(() => {
    if (!videoRef.current || requestingPlay.current)
      return;
    videoRef.current.pause();
    isPlayingRef.current = false;
  }, []);
  return { play, pause, setProgress, isPlaying: isPlayingRef };
}
function useAutoplayBehavior({ playingProp, muted, loop, playsinline, controls }) {
  const [initialPlayingProp] = useState3(() => playingProp);
  const [hasPlayingPropChanged, setHasPlayingPropChanged] = useState3(false);
  if (playingProp !== initialPlayingProp && !hasPlayingPropChanged) {
    setHasPlayingPropChanged(true);
  }
  const behavesAsGif = (
    // passing `playing === true` on mount indicates that the video should
    // autoplay, like a GIF
    initialPlayingProp && muted && loop && playsinline && !controls && // Some users of the <Video> component use it by wrapping it with
    // another smart component and adding their own controls on top. (The
    // controls use transitions to control the video: e.g., when clicking
    // the play button, the smart component will transition to a state with
    // <Video playing={true} />.) In this case, we don't want the video to
    // behave as a gif, as it will be weird if the video suddenly started
    // acting as such (and auto-pausing when leaving the viewport) as soon
    // as the site visitor mutes it and clicks “Play”.
    !hasPlayingPropChanged
  );
  let autoplay;
  if (behavesAsGif)
    autoplay = "on-viewport";
  else if (initialPlayingProp)
    autoplay = "on-mount";
  else
    autoplay = "no-autoplay";
  return autoplay;
}
var VideoMemo = /* @__PURE__ */ memo(function VideoInner(props) {
  const {
    // default props
    srcType = "URL",
    srcUrl,
    srcFile = "",
    posterEnabled = false,
    controls = false,
    playing = true,
    loop = true,
    muted = true,
    playsinline = true,
    restartOnEnter = false,
    objectFit = "cover",
    backgroundColor = "rgba(0,0,0,0)",
    radius = 0,
    volume = 25,
    startTime: startTimeProp = 0,
    poster,
    playing: playingProp,
    progress,
    onSeeked,
    onPause,
    onPlay,
    onEnd,
    onClick,
    onMouseEnter,
    onMouseLeave,
    onMouseDown,
    onMouseUp
  } = props;
  const videoRef = useRef3();
  const isSafari = useIsBrowserSafari();
  const wasPausedOnLeave = useRef3(null);
  const wasEndedOnLeave = useRef3(null);
  const isOnCanvas = useIsOnCanvas();
  const renderTarget = useRenderTarget();
  const isStaticRenderer = isOnCanvas || renderTarget === RenderTarget3.export;
  const borderRadius = useRadius(props);
  const autoplayBehavior = isStaticRenderer ? "no-autoplay" : useAutoplayBehavior({ playingProp, muted, loop, playsinline, controls });
  const isInViewport = isStaticRenderer ? true : useInView(videoRef);
  const isCloseToViewport = isStaticRenderer ? false : useInView(videoRef, { margin: "10%", once: true });
  const startTime = startTimeProp === 100 ? 99.9 : startTimeProp;
  const { play, pause, setProgress, isPlaying } = usePlaybackControls(videoRef);
  useEffect7(() => {
    if (isStaticRenderer)
      return;
    if (autoplayBehavior === "on-viewport")
      return;
    if (playingProp)
      play();
    else
      pause();
  }, [autoplayBehavior, playingProp]);
  useEffect7(() => {
    if (isStaticRenderer)
      return;
    if (isInViewport && playingProp && autoplayBehavior !== "no-autoplay")
      play();
    if (autoplayBehavior !== "on-viewport")
      return;
    pause();
  }, [autoplayBehavior, isInViewport, playingProp]);
  useEffect7(() => {
    if (!isOnCanvas || poster || posterEnabled || startTime || !videoRef.current)
      return;
    videoRef.current.currentTime = 0.01;
  }, [posterEnabled, poster, startTime]);
  const isMountedAndReadyForProgressChanges = useRef3(false);
  useEffect7(() => {
    if (!isMountedAndReadyForProgressChanges.current) {
      isMountedAndReadyForProgressChanges.current = true;
      return;
    }
    const rawProgressValue = isMotionValue2(progress) ? progress.get() : (progress ?? 0) * 0.01;
    setProgress(
      // When the progress value exists (e.g. <Video startTime={10}
      // progress={50} />), we respect the `progress` value over
      // `startTime`, even if `startTime` changes. That’s because
      // `startTime` == start == changing it shouldn’t affect the current
      // progress
      (rawProgressValue ?? 0) || // Then why fall back to `startTime` when `progress` doesn’t exist,
      // you might ask? Now, that’s for
      // - canvas UX: we want the video progress to change when the user
      //   is scrobbling the “Start Time” in component settings.
      // - backwards compatibility: maybe some users *are* scrobbling
      //   using `startTime` instead of `progress`? We don’t know, and it
      //   always supported it, so let’s not break it
      (startTime ?? 0) / 100
    );
  }, [startTime, srcFile, srcUrl, progress]);
  useEffect7(() => {
    if (!isMotionValue2(progress))
      return;
    return progress.on("change", (value) => setProgress(value));
  }, [progress]);
  useOnEnter(() => {
    if (wasPausedOnLeave.current === null)
      return;
    if (videoRef.current) {
      if (!wasEndedOnLeave && loop || !wasPausedOnLeave.current)
        play();
    }
  });
  useOnExit(() => {
    if (videoRef.current) {
      wasEndedOnLeave.current = videoRef.current.ended;
      wasPausedOnLeave.current = videoRef.current.paused;
      pause();
    }
  });
  const src = useMemo4(() => {
    let fragment = "";
    if (srcType === "URL")
      return srcUrl + fragment;
    if (srcType === "Upload")
      return srcFile + fragment;
  }, [srcType, srcFile, srcUrl, startTime]);
  useEffect7(() => {
    if (isSafari && videoRef.current && autoplayBehavior === "on-mount") {
      setTimeout(() => play(), 50);
    }
  }, []);
  useEffect7(() => {
    if (videoRef.current && !muted)
      videoRef.current.volume = (volume ?? 0) / 100;
  }, [volume]);
  const handleReady = () => {
    const video = videoRef.current;
    if (!video)
      return;
    if (video.currentTime < 0.3 && startTime > 0)
      setProgress((startTime ?? 0) * 0.01);
    if (
      // when the component updates (e.g. only srcFile/url changes), and the video was already playing, keep playing
      isPlaying.current || autoplayBehavior === "on-mount" || playingProp && autoplayBehavior === "on-viewport" && isInViewport
    )
      play();
  };
  return /* @__PURE__ */ _jsx("video", { onClick, onMouseEnter, onMouseLeave, onMouseDown, onMouseUp, src, loop, ref: videoRef, onSeeked: (e) => onSeeked?.(e), onPause: (e) => onPause?.(e), onPlay: (e) => onPlay?.(e), onEnded: (e) => onEnd?.(e), autoPlay: isPlaying.current || autoplayBehavior === "on-mount" || playingProp && autoplayBehavior === "on-viewport" && isInViewport, preload: isPlaying.current ? "auto" : isStaticRenderer && !poster ? "metadata" : autoplayBehavior !== "on-mount" && !isCloseToViewport ? "none" : (
    // `autoplay` overrides this too
    "metadata"
  ), poster: posterEnabled && !srcFile && srcUrl === defaultVideo ? "https://framerusercontent.com/images/5ILRvlYXf72kHSVHqpa3snGzjU.jpg" : posterEnabled && poster ? poster : void 0, onLoadedData: handleReady, controls, muted: isStaticRenderer ? true : muted, playsInline: playsinline, style: { cursor: !!onClick ? "pointer" : "auto", width: "100%", height: "100%", borderRadius, display: "block", objectFit, backgroundColor, objectPosition: "50% 50%" } });
});
Video.displayName = "Video";
function capitalizeFirstLetter(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
function titleCase(value) {
  const groups = value.match(/[A-Z]{2,}|[A-Z][a-z]+|[a-z]+|[A-Z]|\d+/gu) || [];
  return groups.map(capitalizeFirstLetter).join(" ");
}
var objectFitOptions = ["cover", "fill", "contain", "scale-down", "none"];
addPropertyControls(Video, {
  srcType: { type: ControlType4.Enum, displaySegmentedControl: true, title: "Source", options: ["URL", "Upload"] },
  srcUrl: { type: ControlType4.String, title: "URL", defaultValue: "https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4", hidden(props) {
    return props.srcType === "Upload";
  } },
  srcFile: { type: ControlType4.File, title: "File", allowedFileTypes: ["mp4", "webm"], hidden(props) {
    return props.srcType === "URL";
  } },
  playing: { type: ControlType4.Boolean, title: "Playing", enabledTitle: "Yes", disabledTitle: "No" },
  ...borderRadiusControl,
  posterEnabled: { type: ControlType4.Boolean, title: "Poster", enabledTitle: "Yes", disabledTitle: "No" },
  poster: { type: ControlType4.Image, title: "Image", hidden: ({ posterEnabled }) => !posterEnabled, description: "We recommend adding a poster. [Learn more](https://www.framer.com/help/articles/how-are-videos-optimized-in-framer/)." },
  backgroundColor: { type: ControlType4.Color, title: "Background", defaultValue: "rgba(0,0,0,0)" },
  startTime: { title: "Start Time", type: ControlType4.Number, min: 0, max: 100, step: 0.1, unit: "%" },
  loop: { type: ControlType4.Boolean, title: "Loop", enabledTitle: "Yes", disabledTitle: "No" },
  objectFit: { type: ControlType4.Enum, title: "Fit", options: objectFitOptions, optionTitles: objectFitOptions.map(titleCase) },
  // restartOnEnter: {
  //     type: ControlType.Boolean,
  //     title: "On ReEnter",
  //     enabledTitle: "Restart",
  //     disabledTitle: "Resume",
  // },
  controls: { type: ControlType4.Boolean, title: "Controls", enabledTitle: "Show", disabledTitle: "Hide", defaultValue: false },
  muted: { type: ControlType4.Boolean, title: "Muted", enabledTitle: "Yes", disabledTitle: "No" },
  volume: { type: ControlType4.Number, max: 100, min: 0, unit: "%", hidden: ({ muted }) => muted, defaultValue: 25 },
  onEnd: { type: ControlType4.EventHandler },
  onSeeked: { type: ControlType4.EventHandler },
  onPause: { type: ControlType4.EventHandler },
  onPlay: { type: ControlType4.EventHandler },
  ...defaultEvents
});

// http-url:https://framerusercontent.com/modules/UIrMjSS6ZX89L0CsT8k6/3dMrKtwDsHhQeeykStyV/Carousel.js
import { jsx as _jsx2, jsxs as _jsxs } from "react/jsx-runtime";
import { Children, useCallback as useCallback3, useEffect as useEffect8, useState as useState4, useRef as useRef4, cloneElement, startTransition, useId } from "react";
import { addPropertyControls as addPropertyControls2, ControlType as ControlType5, RenderTarget as RenderTarget4 } from "./_framer-runtime.js";
import { scroll, resize } from "@motionone/dom";
import { clamp } from "@motionone/utils";
import { animate as animate2, motion, useMotionValue, useTransform, useReducedMotion, LayoutGroup } from "framer-motion";
function calcMaskWidth([inset, width]) {
  return inset + (100 - inset) * (width / 100) * 0.5;
}
function checkLimit(progress, target, { edgeOpacity, moreItems, buttonRef }, transition) {
  if (moreItems.current && progress === target) {
    moreItems.current = false;
    animate2(edgeOpacity, 1, transition);
    buttonRef.current?.setAttribute("disabled", "");
  } else if (!moreItems.current && progress !== target) {
    moreItems.current = true;
    animate2(edgeOpacity, 0, transition);
    buttonRef.current?.removeAttribute("disabled");
  }
}
function useGUI(initialMoreItems, initialAlpha) {
  const moreItems = useRef4(initialMoreItems);
  const edgeOpacity = useMotionValue(moreItems.current ? 0 : 1);
  const fadeOpacity = useTransform(edgeOpacity, [0, 1], [initialAlpha || 0, 1]);
  const buttonOpacity = useTransform(edgeOpacity, (v) => 1 - v);
  const buttonRef = useRef4(null);
  const pointerEvents = useTransform(buttonOpacity, (v) => v > 0.2 ? "auto" : "none");
  const cursor = useTransform(pointerEvents, (v) => v === "auto" ? "pointer" : "default");
  const buttonStyle = { ...baseButtonStyles, opacity: buttonOpacity, pointerEvents, cursor };
  return { moreItems, fadeOpacity, edgeOpacity, buttonStyle, buttonRef };
}
function setAriaVisible({ element }) {
  element.setAttribute("aria-hidden", false);
}
function useScrollLimits(container, axis, directionModifier, scrollInfo, updateCurrentScroll, targetScroll, checkLimits, measureItems) {
  useEffect8(() => {
    if (!container.current)
      return;
    const updateScrollInfo = (info) => {
      scrollInfo.current = info[axis];
      if (info[axis].current * directionModifier === targetScroll.current) {
        targetScroll.current = void 0;
      }
      updateCurrentScroll(info[axis].current);
      checkLimits();
    };
    const stopScroll = scroll(updateScrollInfo, { container: container.current, axis });
    const stopResize = resize(container.current, () => {
      measureItems();
      checkLimits();
    });
    return () => {
      stopScroll();
      stopResize();
    };
  }, [checkLimits, measureItems]);
}
function Carousel({ slots, gap, axis, align, sizingObject, fadeObject, arrowObject, snapObject, progressObject, ariaLabel, borderRadius, effectsObject, ...props }) {
  const filteredSlots = slots?.filter(Boolean);
  const numItems = Children.count(filteredSlots);
  const isCanvas = RenderTarget4.current() === RenderTarget4.canvas;
  const writingDirection = useWritingDirection();
  const directionModifier = axis && writingDirection === "rtl" ? -1 : 1;
  const padding = usePadding(props);
  const axisLabel = axis ? "x" : "y";
  const { fadeContent, fadeWidth, fadeInset, fadeTransition, fadeAlpha } = fadeObject;
  const { snap, snapEdge, fluid } = snapObject;
  const { widthType, widthInset, widthColumns, heightType, heightInset, heightRows } = sizingObject;
  const { showScrollbar, showProgressDots, dotSize, dotsInset, dotsRadius, dotsPadding, dotsGap, dotsFill, dotsBackground, dotsActiveOpacity, dotsOpacity, dotsBlur } = progressObject;
  const { showMouseControls, arrowSize, arrowRadius, arrowFill, leftArrow, rightArrow, arrowPadding } = arrowObject;
  const scrollInfo = useRef4(void 0);
  const targetScroll = useRef4(void 0);
  const currentScroll = useMotionValue(0);
  const updateCurrentScroll = (newScroll) => {
    currentScroll.set(targetScroll.current !== void 0 ? targetScroll.current : newScroll);
  };
  const start = useGUI(writingDirection === "rtl", fadeAlpha);
  const end = useGUI(writingDirection !== "rtl", fadeAlpha);
  const startMaskInset = useMotionValue(fadeInset * 0.5);
  const endMaskInset = useTransform(startMaskInset, (v) => 100 - v);
  const baseWidth = useMotionValue(fadeWidth);
  const startMaskWidth = useTransform([startMaskInset, baseWidth], calcMaskWidth);
  const endMaskWidth = useTransform(startMaskWidth, (v) => 100 - v);
  const direction = useMotionValue(axis ? "right" : "bottom");
  const mask = useTransform([direction, start.fadeOpacity, startMaskInset, startMaskWidth, end.fadeOpacity, endMaskInset, endMaskWidth], (latest) => {
    return `linear-gradient(to ${latest[0]}, rgb(0, 0, 0, ${latest[1]}) ${latest[2]}%, rgb(0, 0, 0, 1) ${latest[3]}%, rgba(0, 0, 0, 1) ${latest[6]}%, rgb(0, 0, 0, ${latest[4]}) ${latest[5]}%)`;
  });
  const carouselRef = useRef4(null);
  const [numPages, setNumPages] = useState4(isCanvas ? 4 : 1);
  const itemStyle = { scrollSnapAlign: snapEdge, flexShrink: 0 };
  const childStyle = {};
  if (align === "stretch") {
    if (axis) {
      childStyle.height = "100%";
      itemStyle.height = "auto";
    } else {
      childStyle.width = "100%";
      itemStyle.width = "auto";
    }
  }
  if (!fluid) {
    itemStyle.scrollSnapStop = "always";
  }
  if (widthType === "stretch") {
    itemStyle.width = `calc(100% - ${widthInset || 0}px)`;
    childStyle.width = "100%";
  } else if (widthType === "columns") {
    itemStyle.width = `calc(${100 / widthColumns}% - ${gap}px + ${gap / widthColumns}px)`;
    childStyle.width = "100%";
  }
  if (heightType === "stretch") {
    itemStyle.height = `calc(100% - ${heightInset || 0}px)`;
    childStyle.height = "100%";
  } else if (heightType === "rows") {
    itemStyle.height = `calc(${100 / heightRows}% - ${gap}px + ${gap / heightRows}px)`;
    childStyle.height = "100%";
  }
  const scrollOverflow = isCanvas ? "hidden" : "auto";
  const containerStyle = { ...baseContainerStyle, padding };
  const carouselStyle = { ...baseCarouselStyle, gap, alignItems: align, flexDirection: axis ? "row" : "column", overflowX: axis ? scrollOverflow : "hidden", overflowY: axis ? "hidden" : scrollOverflow, scrollSnapType: snap ? `${axisLabel} mandatory` : void 0, WebkitOverflowScrolling: "touch", WebkitMaskImage: fadeContent ? mask : void 0, maskImage: fadeContent ? mask : void 0, borderRadius };
  const carouselA11y = { ["aria-roledescription"]: "carousel" };
  if (ariaLabel) {
    carouselA11y["aria-title"] = ariaLabel;
  }
  const itemA11y = {};
  if (align === "stretch") {
    itemA11y["aria-role"] = "group";
    itemA11y["aria-roledescription"] = "slide";
  }
  if (!isCanvas) {
    const itemSizes = useRef4([]);
    useScrollLimits(carouselRef, axisLabel, directionModifier, scrollInfo, updateCurrentScroll, targetScroll, useCallback3(() => {
      if (!scrollInfo.current)
        return;
      const { targetLength, containerLength, scrollLength } = scrollInfo.current;
      const current = currentScroll.get();
      if (!targetLength && !containerLength)
        return;
      if (targetLength > containerLength) {
        checkLimit(current * directionModifier, 0, start, fadeTransition);
        checkLimit(current * directionModifier, scrollLength, end, fadeTransition);
        for (let i = 0; i < itemSizes.current.length; i++) {
          const { element, start: start2, end: end2 } = itemSizes.current[i];
          const outOfView = end2 < current || start2 > current + containerLength;
          element.setAttribute("aria-hidden", outOfView);
          if (!outOfView) {
            element.querySelectorAll("button,a").forEach((el) => {
              const orig = el.dataset.origTabIndex;
              if (orig)
                el.tabIndex = orig;
              else
                el.removeAttribute("tabIndex");
            });
          } else {
            element.querySelectorAll("button,a").forEach((el) => {
              const orig = el.getAttribute("tabIndex");
              if (orig)
                el.dataset.origTabIndex = orig;
              el.tabIndex = -1;
            });
          }
        }
      } else {
        checkLimit(0, 0, start, fadeTransition);
        checkLimit(1, 1, end, fadeTransition);
        itemSizes.current.forEach(setAriaVisible);
      }
      let newNumPages = Math.ceil(targetLength / containerLength);
      if (!isNaN(newNumPages)) {
        if (newNumPages / numItems > 0.65)
          newNumPages = numItems;
        if (newNumPages !== numPages)
          setNumPages(newNumPages);
      }
    }, [numPages]), useCallback3(() => {
      if (!carouselRef.current)
        return;
      itemSizes.current = Array.from(carouselRef.current.children).map((element) => {
        return axis ? { element, start: element.offsetLeft, end: element.offsetLeft + element.offsetWidth } : { element, start: element.offsetTop, end: element.offsetTop + element.offsetHeight };
      });
    }, []));
  }
  if (isCanvas) {
    useEffect8(() => {
      baseWidth.set(fadeWidth);
    }, [fadeWidth]);
    useEffect8(() => {
      startMaskInset.set(fadeInset * 0.5);
    }, [fadeInset]);
    useEffect8(() => {
      direction.set(axis ? "right" : "bottom");
    }, [axis]);
  }
  const isReducedMotion = useReducedMotion();
  const goto = (scrollTo) => {
    targetScroll.current = scrollTo;
    const options = axis ? { left: scrollTo } : { top: scrollTo };
    carouselRef.current.scrollTo({ ...options, behavior: isReducedMotion ? "auto" : "smooth" });
  };
  const gotoPage = (page, adjustment = 0) => {
    if (!scrollInfo.current)
      return;
    const { scrollLength } = scrollInfo.current;
    const totalLen = scrollLength / (numPages - 1);
    goto((page * totalLen + adjustment * totalLen) * directionModifier);
  };
  const gotoDelta = (delta) => () => {
    if (!scrollInfo.current)
      return;
    const { containerLength, scrollLength } = scrollInfo.current;
    const current = currentScroll.get() * directionModifier;
    const pageLength = scrollLength / numPages;
    const currentPage = clamp(0, numPages - 1, Math.floor(current / pageLength));
    let adjustment = 0;
    if (snap && (snapEdge === "start" || snapEdge === "end") && delta >= 1)
      adjustment = 0.4;
    gotoPage(currentPage + delta, adjustment);
  };
  if (numItems === 0) {
    return /* @__PURE__ */ _jsx2(Placeholder, {});
  }
  const dots = [];
  const dotsBlurStyle = {};
  if (numPages > 1 && showProgressDots && !showScrollbar) {
    for (let i = 0; i < numPages; i++) {
      const isSelected = isCanvas && !i || false;
      dots.push(/* @__PURE__ */ _jsx2(Dot, { dotStyle: { ...dotStyle, width: dotSize, height: dotSize, backgroundColor: dotsFill }, buttonStyle: baseButtonStyles, isSelected, selectedOpacity: dotsActiveOpacity, opacity: dotsOpacity, onClick: () => startTransition(() => gotoPage(i)), currentScroll, scrollInfo, total: numPages, index: i, gap: dotsGap, padding: dotsPadding, axis, directionModifier }));
    }
    if (dotsBlur) {
      dotsBlurStyle.backdropFilter = dotsBlurStyle.WebkitBackdropFilter = `blur(${dotsBlur}px)`;
    }
  }
  const leftArrowSrc = leftArrow || "https://framerusercontent.com/images/6tTbkXggWgQCAJ4DO2QEdXXmgM.svg";
  const rightArrowSrc = rightArrow || "https://framerusercontent.com/images/11KSGbIZoRSg4pjdnUoif6MKHI.svg";
  return /* @__PURE__ */ _jsxs("section", { style: containerStyle, ...carouselA11y, children: [/* @__PURE__ */ _jsx2(motion.ul, { ref: carouselRef, style: carouselStyle, className: "framer--carousel", "data-show-scrollbar": showScrollbar, "aria-atomic": "false", "aria-live": "polite", onWheel: () => targetScroll.current = void 0, children: Children.map(filteredSlots, (child, index) => /* @__PURE__ */ _jsx2(AutoIdLayoutGroup, { inherit: "id", children: /* @__PURE__ */ _jsx2("li", { style: itemStyle, ...itemA11y, "aria-label": `${index + 1} of ${numItems}`, children: /* @__PURE__ */ cloneElement(child, { ...child.props, style: { ...child.props?.style, ...childStyle } }) }) })) }), /* @__PURE__ */ _jsxs("fieldset", { style: { ...controlsStyles, padding: arrowPadding, display: "flex", flexDirection: axis ? "row" : "column" }, "aria-label": "Carousel pagination controls", className: "framer--carousel-controls", "data-show-mouse-controls": showMouseControls, children: [
    // isMouseDevice &&
    /* @__PURE__ */ _jsx2(motion.button, { ref: start.buttonRef, type: "button", style: { ...start.buttonStyle, backgroundColor: arrowFill, width: arrowSize, height: arrowSize, borderRadius: arrowRadius, rotate: !axis ? 90 : 0, display: showMouseControls ? "block" : "none" }, onClick: gotoDelta(-1), "aria-label": "Previous", whileTap: { scale: 0.9 }, transition: { duration: 0.05 }, children: /* @__PURE__ */ _jsx2("img", { decoding: "async", alt: "", width: arrowSize, height: arrowSize, src: writingDirection === "rtl" && axis ? rightArrowSrc : leftArrowSrc }) }),
    // isMouseDevice &&
    /* @__PURE__ */ _jsx2(motion.button, { ref: end.buttonRef, type: "button", style: { ...end.buttonStyle, backgroundColor: arrowFill, width: arrowSize, height: arrowSize, borderRadius: arrowRadius, rotate: !axis ? 90 : 0, display: showMouseControls ? "block" : "none" }, onClick: gotoDelta(1), "aria-label": "Next", whileTap: { scale: 0.9 }, transition: { duration: 0.05 }, children: /* @__PURE__ */ _jsx2("img", { decoding: "async", alt: "", width: arrowSize, height: arrowSize, src: writingDirection === "rtl" && axis ? leftArrowSrc : rightArrowSrc }) }),
    dots.length > 1 ? /* @__PURE__ */ _jsx2("div", { style: { ...dotsContainerStyle, left: axis ? "50%" : dotsInset, top: !axis ? "50%" : "unset", transform: axis ? "translateX(-50%)" : "translateY(-50%)", flexDirection: axis ? "row" : "column", bottom: axis ? dotsInset : "unset", borderRadius: dotsRadius, backgroundColor: dotsBackground, ...dotsBlurStyle }, children: dots }) : null
  ] }), /* @__PURE__ */ _jsx2(MouseStyles, {})] });
}
Carousel.defaultProps = { gap: 10, padding: 10, progressObject: { showScrollbar: false, showProgressDots: false }, sizingObject: { widthType: "auto", widthOffset: 0, widthColumns: 2, heightType: "auto", heightOffset: 0, heightRows: 2 }, borderRadius: 0 };
addPropertyControls2(Carousel, { slots: { type: ControlType5.Array, title: "Children", control: { type: ControlType5.ComponentInstance } }, axis: { type: ControlType5.Enum, title: "Direction", options: [true, false], optionIcons: ["direction-horizontal", "direction-vertical"], displaySegmentedControl: true }, align: { type: ControlType5.Enum, title: "Align", options: ["flex-start", "center", "flex-end"], optionIcons: { axis: { true: ["align-top", "align-middle", "align-bottom"], false: ["align-left", "align-center", "align-right"] } }, defaultValue: "center", displaySegmentedControl: true }, gap: { type: ControlType5.Number, title: "Gap" }, ...paddingControl, sizingObject: { type: ControlType5.Object, title: "Sizing", controls: { widthType: { type: ControlType5.Enum, title: "Width", options: ["auto", "stretch", "columns"], optionTitles: ["Auto", "Stretch", "Columns"], defaultValue: "auto" }, widthInset: { type: ControlType5.Number, title: "Inset", min: 0, max: 500, defaultValue: 0, hidden: (props) => props.widthType !== "stretch" }, widthColumns: { type: ControlType5.Number, title: "Columns", min: 1, max: 10, defaultValue: 2, displayStepper: true, hidden: (props) => props.widthType !== "columns" }, heightType: { type: ControlType5.Enum, title: "Height", options: ["auto", "stretch", "rows"], optionTitles: ["Auto", "Stretch", "Rows"], defaultValue: "auto" }, heightInset: { type: ControlType5.Number, title: "Inset", min: 0, max: 500, defaultValue: 0, hidden: (props) => props.heightType !== "stretch" }, heightRows: { type: ControlType5.Number, title: "Rows", min: 1, max: 10, defaultValue: 2, displayStepper: true, hidden: (props) => props.heightType !== "rows" } } }, snapObject: { type: ControlType5.Object, title: "Snapping", controls: { snap: { type: ControlType5.Boolean, title: "Enable" }, snapEdge: { type: ControlType5.Enum, title: "Edge", options: ["start", "center", "end"], optionTitles: ["Left", "Center", "Right"], defaultValue: "center", hidden: (props) => !props.snap }, fluid: { type: ControlType5.Boolean, title: "Fluid", defaultValue: false, hidden: (props) => !props.snap } } }, fadeObject: { type: ControlType5.Object, title: "Fading", controls: { fadeContent: { type: ControlType5.Boolean, title: "Enable", defaultValue: false }, fadeWidth: { type: ControlType5.Number, title: "Width", defaultValue: 25, min: 0, max: 100, unit: "%", hidden: (props) => !props.fadeContent }, fadeInset: { type: ControlType5.Number, title: "Inset", defaultValue: 0, min: 0, max: 100, unit: "%", hidden: (props) => !props.fadeContent }, fadeAlpha: { type: ControlType5.Number, title: "Opacity", hidden: (props) => !props.fadeContent, min: 0, max: 1, step: 0.05, defaultValue: 0 }, fadeTransition: { type: ControlType5.Transition, title: "Transition", hidden: (props) => !props.fadeContent } } }, progressObject: { type: ControlType5.Object, title: "Progress", controls: { showScrollbar: { type: ControlType5.Boolean, title: "Scroll Bar", defaultValue: false }, showProgressDots: { type: ControlType5.Boolean, title: "Dots", defaultValue: false, hidden: (props) => props.showScrollbar }, dotSize: { type: ControlType5.Number, title: "Size", min: 1, max: 100, defaultValue: 10, displayStepper: true, hidden: (props) => !props.showProgressDots || props.showScrollbar }, dotsInset: { type: ControlType5.Number, title: "Inset", min: 0, max: 100, defaultValue: 10, displayStepper: true, hidden: (props) => !props.showProgressDots || props.showScrollbar }, dotsGap: { type: ControlType5.Number, title: "Gap", min: 0, max: 100, defaultValue: 10, displayStepper: true, hidden: (props) => !props.showProgressDots || props.showScrollbar }, dotsPadding: { type: ControlType5.Number, title: "Padding", min: 0, max: 100, defaultValue: 10, displayStepper: true, hidden: (props) => !props.showProgressDots || props.showScrollbar }, dotsFill: { type: ControlType5.Color, title: "Fill", defaultValue: "#fff", hidden: (props) => !props.showProgressDots || props.showScrollbar }, dotsBackground: { type: ControlType5.Color, title: "Backdrop", defaultValue: "rgba(0,0,0,0.2)", hidden: (props) => !props.showProgressDots || props.showScrollbar }, dotsRadius: { type: ControlType5.Number, title: "Radius", min: 0, max: 200, defaultValue: 50, hidden: (props) => !props.showProgressDots || props.showScrollbar }, dotsOpacity: { type: ControlType5.Number, title: "Opacity", min: 0, max: 1, defaultValue: 0.5, step: 0.1, displayStepper: true, hidden: (props) => !props.showProgressDots || props.showScrollbar }, dotsActiveOpacity: { type: ControlType5.Number, title: "Current", min: 0, max: 1, defaultValue: 1, step: 0.1, displayStepper: true, hidden: (props) => !props.showProgressDots || props.showScrollbar }, dotsBlur: { type: ControlType5.Number, title: "Blur", min: 0, max: 50, defaultValue: 4, step: 1, hidden: (props) => !props.showProgressDots || props.showScrollbar } } }, arrowObject: { type: ControlType5.Object, title: "Arrows", controls: { showMouseControls: { type: ControlType5.Boolean, title: "Show", defaultValue: true }, arrowFill: { type: ControlType5.Color, title: "Fill", defaultValue: "rgba(0,0,0,0.2)", hidden: (props) => !props.showMouseControls }, leftArrow: { type: ControlType5.Image, title: "Previous", hidden: (props) => !props.showMouseControls }, rightArrow: { type: ControlType5.Image, title: "Next", hidden: (props) => !props.showMouseControls }, arrowSize: { type: ControlType5.Number, title: "Size", min: 0, max: 200, displayStepper: true, defaultValue: 40, hidden: (props) => !props.showMouseControls }, arrowRadius: { type: ControlType5.Number, title: "Radius", min: 0, max: 500, defaultValue: 40, hidden: (props) => !props.showMouseControls }, arrowPadding: { type: ControlType5.Number, title: "Inset", min: 0, max: 100, defaultValue: 20, displayStepper: true, hidden: (props) => !props.showMouseControls } } }, ariaLabel: { type: ControlType5.String, title: "Aria Label", placeholder: "Movies..." }, borderRadius: { type: ControlType5.Number, title: "Radius", min: 0, max: 500, displayStepper: true, defaultValue: 0 } });
function Dot({ currentScroll, scrollInfo, isSelected, selectedOpacity, opacity: unselectedOpacity, total, index, dotStyle: dotStyle2, buttonStyle, gap, padding, axis, directionModifier, ...props }) {
  const opacity = useTransform(currentScroll, (v) => {
    if (!scrollInfo.current?.scrollLength) {
      return index === 0 ? selectedOpacity : unselectedOpacity;
    }
    const currentScroll2 = v * directionModifier;
    const pageLength = scrollInfo.current?.scrollLength / total;
    const minScroll = pageLength * index;
    const maxScroll = minScroll + pageLength;
    const isSelected2 = currentScroll2 >= minScroll && (index < total - 1 ? currentScroll2 < maxScroll : index === total - 1);
    return isSelected2 ? selectedOpacity : unselectedOpacity;
  });
  const inlinePadding = gap / 2;
  let top = !axis && index > 0 ? inlinePadding : padding;
  let bottom = !axis && index !== total - 1 ? inlinePadding : padding;
  let right = axis && index !== total - 1 ? inlinePadding : padding;
  let left = axis && index > 0 ? inlinePadding : padding;
  return /* @__PURE__ */ _jsx2("button", { "aria-label": `Scroll to page ${index + 1}`, type: "button", ...props, style: { ...buttonStyle, padding: `${top}px ${right}px ${bottom}px ${left}px` }, children: /* @__PURE__ */ _jsx2(motion.div, { style: { ...dotStyle2, opacity } }) });
}
function Placeholder() {
  return /* @__PURE__ */ _jsxs("section", { style: placeholderStyles, children: [/* @__PURE__ */ _jsx2("div", { style: emojiStyles, children: "\u2728" }), /* @__PURE__ */ _jsx2("p", { style: titleStyles, children: "Connect to Content" }), /* @__PURE__ */ _jsx2("p", { style: subtitleStyles, children: "Add layers or components to swipe between." })] });
}
function MouseStyles() {
  return /* @__PURE__ */ _jsx2("div", { dangerouslySetInnerHTML: { __html: `<style>@media (pointer: fine) {
                .framer--carousel[data-show-scrollbar="false"]::-webkit-scrollbar {
                    display: none;
                    -webkit-appearance: none;
                    width: 0;
                    height: 0;
                }

                .framer--carousel[data-show-scrollbar="false"]::-webkit-scrollbar-thumb {
                    display: none;
                }

                .framer--carousel[data-show-scrollbar="false"] {
                    scrollbar-width: none;
                    scrollbar-height: none;
                }
            }</style>` } });
}
var placeholderStyles = { display: "flex", width: "100%", height: "100%", placeContent: "center", placeItems: "center", flexDirection: "column", color: "#96F", background: "rgba(136, 85, 255, 0.1)", fontSize: 11, overflow: "hidden", padding: "20px 20px 30px 20px" };
var emojiStyles = { fontSize: 32, marginBottom: 10 };
var titleStyles = { margin: 0, marginBottom: 10, fontWeight: 600, textAlign: "center" };
var subtitleStyles = { margin: 0, opacity: 0.7, maxWidth: 130, lineHeight: 1.5, textAlign: "center" };
var baseContainerStyle = { display: "flex", overflow: "hidden", width: "100%", height: "100%", position: "relative" };
var baseCarouselStyle = { padding: 0, margin: 0, listStyle: "none", position: "relative", display: "flex", flex: "1 1 100%", width: "100%", height: "100%" };
var baseButtonStyles = { border: "none", display: "flex", placeContent: "center", placeItems: "center", overflow: "hidden", background: "transparent", cursor: "pointer", margin: 0, padding: 0 };
var controlsStyles = { display: "flex", justifyContent: "space-between", alignItems: "center", position: "absolute", top: 0, left: 0, right: 0, bottom: 0, pointerEvents: "none", border: 0, padding: 0, margin: 0 };
var dotsContainerStyle = { display: "flex", placeContent: "center", placeItems: "center", overflow: "hidden", position: "absolute", pointerEvents: "auto" };
var dotStyle = { borderRadius: "50%", background: "white", cursor: "pointer", border: "none", placeContent: "center", placeItems: "center", padding: 0 };
function useWritingDirection() {
  const [writingDirection, setWritingDirection] = useState4("ltr");
  useEffect8(() => {
    if (__dai_window?.document?.documentElement?.dir === "rtl") {
      setWritingDirection("rtl");
    }
  }, []);
  return writingDirection;
}
function AutoIdLayoutGroup({ children, ...props }) {
  const id = useId();
  return /* @__PURE__ */ _jsx2(LayoutGroup, { id, ...props, children });
}

// http-url:https://framerusercontent.com/modules/KWpz3L5vFlBkDsozUgW6/fFlIivOeBrYQoKpzFfeR/HvAGEtW08.js
import { jsx as _jsx3, jsxs as _jsxs2 } from "react/jsx-runtime";
import { addFonts, addPropertyControls as addPropertyControls3, ControlType as ControlType6, cx, getFontsFromSharedStyle, RichText, useComponentViewport, useLocaleInfo, useVariantState, withCSS } from "./_framer-runtime.js";
import { LayoutGroup as LayoutGroup2, motion as motion2, MotionConfigContext } from "framer-motion";
import * as React3 from "react";
import { useRef as useRef5 } from "react";

// http-url:https://framerusercontent.com/modules/PSj3JKODBe9uDPXVKGky/DMCRgc6lFQr41aW5lmq3/O3qN9cFvC.js
import { fontStore as fontStore2 } from "./_framer-runtime.js";
fontStore2.loadFonts(["FS;Poppins-medium", "FS;Poppins-bold", "FS;Poppins-bold italic", "FS;Poppins-medium italic"]);
var fonts = [{ explicitInter: true, fonts: [{ cssFamilyName: "Poppins", source: "fontshare", style: "normal", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/K4RHKGAGLQZBXEZQT2O2AGSLKJF2E4YC/JRUTXNFPWLFGIEVSSEYOW7EP7TYM3V6A/UCDYLFFGLZRGCFY5GYDYM5LDB52BAR5M.woff2", weight: "500" }, { cssFamilyName: "Poppins", source: "fontshare", style: "normal", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/EOHGWBZYYKO6R4PWP4S2B3FFWHHBEZN6/UWQLMF4AFWLXCJQCFV3WRVYC77KZXPRB/FYG6OCH7XOLUUSZTIZE65ATBZWF623O4.woff2", weight: "700" }, { cssFamilyName: "Poppins", source: "fontshare", style: "italic", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/JQL34MORONR7D7BXOVTX3KBGJGEJQ5BJ/CKUZVY5SFANCFAT7FS3MP6ZL4BMEWCJE/NOLRWF3JBJ434MILPG5RB6R2B4HGRSZB.woff2", weight: "700" }, { cssFamilyName: "Poppins", source: "fontshare", style: "italic", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/4HH4RITHYMRL7VREMN2WV2L6LQZKPRWE/ZWMGJ4LKTJ4NT5NKCHS5WLI6CRRRO2SE/OFRM3ATAEVJKZWGG6S4JN4P6SBPN2BLD.woff2", weight: "500" }] }];
var css = [`.framer-pfsV7 .framer-styles-preset-1a3xznl:not(.rich-text-wrapper), .framer-pfsV7 .framer-styles-preset-1a3xznl.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 14px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.02em; --framer-line-height: 1.6em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`, `@media (max-width: 1199px) and (min-width: 768px) { .framer-pfsV7 .framer-styles-preset-1a3xznl:not(.rich-text-wrapper), .framer-pfsV7 .framer-styles-preset-1a3xznl.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 14px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: 767px) and (min-width: 0px) { .framer-pfsV7 .framer-styles-preset-1a3xznl:not(.rich-text-wrapper), .framer-pfsV7 .framer-styles-preset-1a3xznl.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 14px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: -1px) and (min-width: 0px) { .framer-pfsV7 .framer-styles-preset-1a3xznl:not(.rich-text-wrapper), .framer-pfsV7 .framer-styles-preset-1a3xznl.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 13px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`];
var className = "framer-pfsV7";

// http-url:https://framerusercontent.com/modules/KWpz3L5vFlBkDsozUgW6/fFlIivOeBrYQoKpzFfeR/HvAGEtW08.js
var serializationHash = "framer-chDYX";
var variantClassNames = { qro1IVrP7: "framer-v-1axdhei" };
var transition1 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" };
var Transition = ({ value, children }) => {
  const config = React3.useContext(MotionConfigContext);
  const transition = value ?? config.transition;
  const contextValue = React3.useMemo(() => ({ ...config, transition }), [JSON.stringify(transition)]);
  return /* @__PURE__ */ _jsx3(MotionConfigContext.Provider, { value: contextValue, children });
};
var Variants = motion2.create(React3.Fragment);
var getProps2 = ({ badgeTitle, height, id, width, ...props }) => {
  return { ...props, pI9ig_K7p: badgeTitle ?? props.pI9ig_K7p ?? "AI Startup Template" };
};
var createLayoutDependency = (props, variants) => {
  if (props.layoutDependency)
    return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component = /* @__PURE__ */ React3.forwardRef(function(props, ref) {
  const fallbackRef = useRef5(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React3.useId();
  const { activeLocale, setLocale } = useLocaleInfo();
  const componentViewport = useComponentViewport();
  const { style, className: className4, layoutId, variant, pI9ig_K7p, ...restProps } = getProps2(props);
  const { baseVariant, classNames, clearLoadingGesture, gestureHandlers, gestureVariant, isLoading, setGestureState, setVariant, variants } = useVariantState({ defaultVariant: "qro1IVrP7", ref: refBinding, variant, variantClassNames });
  const layoutDependency = createLayoutDependency(props, variants);
  const sharedStyleClassNames = [className];
  const scopingClassNames = cx(serializationHash, ...sharedStyleClassNames);
  return /* @__PURE__ */ _jsx3(LayoutGroup2, { id: layoutId ?? defaultLayoutId, children: /* @__PURE__ */ _jsx3(Variants, { animate: variants, initial: false, children: /* @__PURE__ */ _jsx3(Transition, { value: transition1, children: /* @__PURE__ */ _jsxs2(motion2.div, { ...restProps, ...gestureHandlers, className: cx(scopingClassNames, "framer-1axdhei", className4, classNames), "data-border": true, "data-framer-name": "Badge", layoutDependency, layoutId: "Reelspure__qro1IVrP7", ref: refBinding, style: { "--border-bottom-width": "1px", "--border-color": "rgba(255, 210, 167, 0.15)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backgroundColor: "rgba(255, 210, 167, 0.1)", borderBottomLeftRadius: 100, borderBottomRightRadius: 100, borderTopLeftRadius: 100, borderTopRightRadius: 100, ...style }, children: [/* @__PURE__ */ _jsx3(RichText, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx3(React3.Fragment, { children: /* @__PURE__ */ _jsx3(motion2.p, { className: "framer-styles-preset-1a3xznl", "data-styles-preset": "O3qN9cFvC", dir: "auto", style: { "--framer-text-color": "var(--extracted-r6o4lv, var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0)))" }, children: "AI Startup Template" }) }), className: "framer-cxszjm", "data-framer-name": "Text", fonts: ["Inter"], layoutDependency, layoutId: "Reelspure__UXhu7KsHY", style: { "--extracted-r6o4lv": "var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0))", "--framer-paragraph-spacing": "0px" }, text: pI9ig_K7p, verticalAlignment: "top", withExternalLayout: true }), /* @__PURE__ */ _jsx3(motion2.div, { className: "framer-15ml5xf", "data-framer-name": "Glow top", layoutDependency, layoutId: "Reelspure__yIUM9QwPF", style: { backgroundColor: "var(--token-24ea9764-9eca-4109-972c-ca5955a1ee86, rgb(255, 138, 28))", borderBottomLeftRadius: 37.5, borderBottomRightRadius: 37.5, borderTopLeftRadius: 37.5, borderTopRightRadius: 37.5, filter: "blur(20px)", opacity: 0.8, WebkitFilter: "blur(20px)" } })] }) }) }) });
});
var css2 = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-chDYX.framer-1uoe0jf, .framer-chDYX .framer-1uoe0jf { display: block; }", ".framer-chDYX.framer-1axdhei { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: auto; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 8px 24px 8px 24px; position: relative; width: min-content; will-change: var(--framer-will-change-override, transform); }", ".framer-chDYX .framer-cxszjm { flex: none; height: auto; position: relative; white-space: pre; width: auto; }", ".framer-chDYX .framer-15ml5xf { bottom: -10px; flex: none; height: 20px; left: calc(50.27624309392268% - 64px / 2); overflow: var(--overflow-clip-fallback, clip); position: absolute; width: 64px; will-change: var(--framer-will-change-override, transform); z-index: 0; }", ...css, '.framer-chDYX[data-border="true"]::after, .framer-chDYX [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }'];
var FramerHvAGEtW08 = withCSS(Component, css2, "framer-chDYX");
var HvAGEtW08_default = FramerHvAGEtW08;
FramerHvAGEtW08.displayName = "Badge";
FramerHvAGEtW08.defaultProps = { height: 36, width: 183 };
addPropertyControls3(FramerHvAGEtW08, { pI9ig_K7p: { defaultValue: "AI Startup Template", displayTextArea: false, title: "Badge Title", type: ControlType6.String }, onpI9ig_K7pChange: { changes: "pI9ig_K7p", type: ControlType6.ChangeHandler } });
addFonts(FramerHvAGEtW08, [{ explicitInter: true, fonts: [{ cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2", weight: "400" }] }, ...getFontsFromSharedStyle(fonts)], { supportsExplicitInterCodegen: true });

// http-url:https://framerusercontent.com/modules/6uYXNxIjU6a2r2H60T1o/Ib2ITGBSXgxzVvu2JfXG/UtfoMhaNM.js
import { jsx as _jsx4, jsxs as _jsxs3 } from "react/jsx-runtime";
import { addFonts as addFonts2, addPropertyControls as addPropertyControls4, ControlType as ControlType7, cx as cx2, getFontsFromSharedStyle as getFontsFromSharedStyle2, RichText as RichText2, useComponentViewport as useComponentViewport2, useLocaleInfo as useLocaleInfo2, useVariantState as useVariantState2, withCSS as withCSS2, withFX } from "./_framer-runtime.js";
import { LayoutGroup as LayoutGroup3, motion as motion3, MotionConfigContext as MotionConfigContext2 } from "framer-motion";
import * as React4 from "react";
import { useRef as useRef6 } from "react";

// http-url:https://framerusercontent.com/modules/Rsiqd09xIuUMVCEJqrzP/zy2QEXuHPwGdMubcAJZe/a45QyXXVv.js
import { fontStore as fontStore3 } from "./_framer-runtime.js";
fontStore3.loadFonts(["FS;Poppins-regular", "FS;Poppins-bold", "FS;Poppins-bold italic", "FS;Poppins-italic"]);
var fonts2 = [{ explicitInter: true, fonts: [{ cssFamilyName: "Poppins", source: "fontshare", style: "normal", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/NC2MP33RO4WQTSTEEAWBJLAEXNCNEQVF/7F4U3COKLHQH4WUH3AXPC7N4UELEWJQN/JMWNCAGBH3TLANIVQPVABVAVNV5QERTH.woff2", weight: "400" }, { cssFamilyName: "Poppins", source: "fontshare", style: "normal", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/EOHGWBZYYKO6R4PWP4S2B3FFWHHBEZN6/UWQLMF4AFWLXCJQCFV3WRVYC77KZXPRB/FYG6OCH7XOLUUSZTIZE65ATBZWF623O4.woff2", weight: "700" }, { cssFamilyName: "Poppins", source: "fontshare", style: "italic", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/JQL34MORONR7D7BXOVTX3KBGJGEJQ5BJ/CKUZVY5SFANCFAT7FS3MP6ZL4BMEWCJE/NOLRWF3JBJ434MILPG5RB6R2B4HGRSZB.woff2", weight: "700" }, { cssFamilyName: "Poppins", source: "fontshare", style: "italic", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/7LLTLAW3NRWOADG4II2JGKZC6OSEMBQC/EYFXWX77PEMPU645EAWOTG22E375GULW/SSNNTU67MMJH4CSWT443B4KJ7OB4WFHF.woff2", weight: "400" }] }];
var css3 = [`.framer-o0eW0 .framer-styles-preset-1jaskim:not(.rich-text-wrapper), .framer-o0eW0 .framer-styles-preset-1jaskim.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.02em; --framer-line-height: 1.6em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`, `@media (max-width: 1199px) and (min-width: 768px) { .framer-o0eW0 .framer-styles-preset-1jaskim:not(.rich-text-wrapper), .framer-o0eW0 .framer-styles-preset-1jaskim.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: 767px) and (min-width: 0px) { .framer-o0eW0 .framer-styles-preset-1jaskim:not(.rich-text-wrapper), .framer-o0eW0 .framer-styles-preset-1jaskim.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: -1px) and (min-width: 0px) { .framer-o0eW0 .framer-styles-preset-1jaskim:not(.rich-text-wrapper), .framer-o0eW0 .framer-styles-preset-1jaskim.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 14px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`];
var className2 = "framer-o0eW0";

// http-url:https://framerusercontent.com/modules/8HtBrwjLQBCEYittIekc/kFfzuBpJxVlr58H7Usg0/wUXi25Fn7.js
import { fontStore as fontStore4 } from "./_framer-runtime.js";
fontStore4.loadFonts(["FS;Poppins-semibold", "FS;Poppins-black", "FS;Poppins-black italic", "FS;Poppins-semibold italic"]);
var fonts3 = [{ explicitInter: true, fonts: [{ cssFamilyName: "Poppins", source: "fontshare", style: "normal", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/E6J4GS76KHNRRUWODFCFOX2JRKNRSFVY/3GYVT5S4AH7VMPASDDKOTIPV6P3WJXGI/24R4YOH3G2SFDSTCNHOVGYEX3DMRC3CE.woff2", weight: "600" }, { cssFamilyName: "Poppins", source: "fontshare", style: "normal", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/22GWRXQXMICIWABQXFWKIWZIILKO5JDJ/2BBKMSVLV5CSDOZ7HEEECOTKPOVVJOC3/RNFY4UJD36462ZMGEIC5I7KNE73BPOAU.woff2", weight: "900" }, { cssFamilyName: "Poppins", source: "fontshare", style: "italic", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/2PWH5ACYHQEXIHGDLY5OWYMAC3F65AK5/OD6JOLYDRZZOKZGAPOMF7QEWPC5DTZS6/F5IVXJVPQ2DIFNG5HQZ7NI5VG7P7VDLV.woff2", weight: "900" }, { cssFamilyName: "Poppins", source: "fontshare", style: "italic", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/UIZNW6TUIPHAJY7PGO5Z3D35Q2C3IESY/VMTPLIFREYY73Z7SYHLS2AWXATFX2ZHJ/3Y2FFVDRGJIJT6SO3BLMSB5PFJTFIJG2.woff2", weight: "600" }] }];
var css4 = [`.framer-ZoJSm .framer-styles-preset-xebelr:not(.rich-text-wrapper), .framer-ZoJSm .framer-styles-preset-xebelr.rich-text-wrapper h2 { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Poppins", sans-serif; --framer-font-family-bold-italic: "Poppins", sans-serif; --framer-font-family-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 40px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 900; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 600; --framer-letter-spacing: 0px; --framer-line-height: 1.4em; --framer-paragraph-spacing: 40px; --framer-text-alignment: left; --framer-text-color: #000000; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`, `@media (max-width: 1199px) and (min-width: 810px) { .framer-ZoJSm .framer-styles-preset-xebelr:not(.rich-text-wrapper), .framer-ZoJSm .framer-styles-preset-xebelr.rich-text-wrapper h2 { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-family-bold-italic: "Poppins", sans-serif; --framer-font-family-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 36px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 600; --framer-letter-spacing: 0px; --framer-line-height: 1.2em; --framer-paragraph-spacing: 40px; --framer-text-alignment: left; --framer-text-color: #000000; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: 809px) and (min-width: 0px) { .framer-ZoJSm .framer-styles-preset-xebelr:not(.rich-text-wrapper), .framer-ZoJSm .framer-styles-preset-xebelr.rich-text-wrapper h2 { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-family-bold-italic: "Poppins", sans-serif; --framer-font-family-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 32px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 600; --framer-letter-spacing: 0px; --framer-line-height: 1.3em; --framer-paragraph-spacing: 40px; --framer-text-alignment: left; --framer-text-color: #000000; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`];
var className3 = "framer-ZoJSm";

// http-url:https://framerusercontent.com/modules/6uYXNxIjU6a2r2H60T1o/Ib2ITGBSXgxzVvu2JfXG/UtfoMhaNM.js
var MotionDivWithFX = withFX(motion3.div);
var cycleOrder = ["jKyGvzrVE", "Dy5SRIZr4"];
var serializationHash2 = "framer-LhgcM";
var variantClassNames2 = { Dy5SRIZr4: "framer-v-n0olqc", jKyGvzrVE: "framer-v-ctovk7" };
function addPropertyOverrides(overrides, ...variants) {
  const nextOverrides = {};
  variants?.forEach((variant) => variant && Object.assign(nextOverrides, overrides[variant]));
  return nextOverrides;
}
var animation = { opacity: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 100 };
var transition12 = { bounce: 0.2, delay: 0, duration: 1.4, type: "spring" };
var transition2 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" };
var Transition2 = ({ value, children }) => {
  const config = React4.useContext(MotionConfigContext2);
  const transition = value ?? config.transition;
  const contextValue = React4.useMemo(() => ({ ...config, transition }), [JSON.stringify(transition)]);
  return /* @__PURE__ */ _jsx4(MotionConfigContext2.Provider, { value: contextValue, children });
};
var humanReadableVariantMap = { "Center Content": "Dy5SRIZr4", "Left Content": "jKyGvzrVE" };
var Variants2 = motion3.create(React4.Fragment);
var getProps3 = ({ description, height, id, title, width, ...props }) => {
  return { ...props, B6JmuJVYc: description ?? props.B6JmuJVYc ?? "Carefully curated essentials for every part of your daily routine.", OHYGp3z41: title ?? props.OHYGp3z41 ?? "Product Category", variant: humanReadableVariantMap[props.variant] ?? props.variant ?? "jKyGvzrVE" };
};
var createLayoutDependency2 = (props, variants) => {
  if (props.layoutDependency)
    return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component2 = /* @__PURE__ */ React4.forwardRef(function(props, ref) {
  const fallbackRef = useRef6(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React4.useId();
  const { activeLocale, setLocale } = useLocaleInfo2();
  const componentViewport = useComponentViewport2();
  const { style, className: className4, layoutId, variant, OHYGp3z41, B6JmuJVYc, ...restProps } = getProps3(props);
  const { baseVariant, classNames, clearLoadingGesture, gestureHandlers, gestureVariant, isLoading, setGestureState, setVariant, variants } = useVariantState2({ cycleOrder, defaultVariant: "jKyGvzrVE", ref: refBinding, variant, variantClassNames: variantClassNames2 });
  const layoutDependency = createLayoutDependency2(props, variants);
  const sharedStyleClassNames = [className3, className2];
  const scopingClassNames = cx2(serializationHash2, ...sharedStyleClassNames);
  return /* @__PURE__ */ _jsx4(LayoutGroup3, { id: layoutId ?? defaultLayoutId, children: /* @__PURE__ */ _jsx4(Variants2, { animate: variants, initial: false, children: /* @__PURE__ */ _jsx4(Transition2, { value: transition2, children: /* @__PURE__ */ _jsxs3(MotionDivWithFX, { ...restProps, ...gestureHandlers, __framer__animate: { transition: transition12 }, __framer__animateOnce: true, __framer__enter: animation, __framer__styleAppearEffectEnabled: true, __framer__threshold: 0, __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, className: cx2(scopingClassNames, "framer-ctovk7", className4, classNames), "data-framer-name": "Left Content", layoutDependency, layoutId: "Reelspure__jKyGvzrVE", ref: refBinding, style: { ...style }, ...addPropertyOverrides({ Dy5SRIZr4: { "data-framer-name": "Center Content" } }, baseVariant, gestureVariant), children: [/* @__PURE__ */ _jsx4(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx4(React4.Fragment, { children: /* @__PURE__ */ _jsx4(motion3.h2, { className: "framer-styles-preset-xebelr", "data-styles-preset": "wUXi25Fn7", dir: "auto", style: { "--framer-text-color": "var(--extracted-1of0zx5, var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0)))" }, children: "Product Category" }) }), className: "framer-wc9f6n", "data-framer-name": "Product Category", fonts: ["Inter"], layoutDependency, layoutId: "Reelspure__JmyIyNVyP", style: { "--extracted-1of0zx5": "var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0))", "--framer-paragraph-spacing": "0px" }, text: OHYGp3z41, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides({ Dy5SRIZr4: { children: /* @__PURE__ */ _jsx4(React4.Fragment, { children: /* @__PURE__ */ _jsx4(motion3.h2, { className: "framer-styles-preset-xebelr", "data-styles-preset": "wUXi25Fn7", dir: "auto", style: { "--framer-text-alignment": "center", "--framer-text-color": "var(--extracted-1of0zx5, var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0)))" }, children: "Product Category" }) }) } }, baseVariant, gestureVariant) }), /* @__PURE__ */ _jsx4(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx4(React4.Fragment, { children: /* @__PURE__ */ _jsx4(motion3.p, { className: "framer-styles-preset-1jaskim", "data-styles-preset": "a45QyXXVv", dir: "auto", style: { "--framer-text-color": "var(--extracted-r6o4lv, var(--token-5875f752-ef62-4fd9-b6b6-15e2178edfb0, rgb(102, 102, 102)))" }, children: "Carefully curated essentials for every part of your daily routine." }) }), className: "framer-1geuz5j", "data-framer-name": "Carefully curated essentials for every part of your daily routine.", fonts: ["Inter"], layoutDependency, layoutId: "Reelspure__J2UwUOHFg", style: { "--extracted-r6o4lv": "var(--token-5875f752-ef62-4fd9-b6b6-15e2178edfb0, rgb(102, 102, 102))", "--framer-paragraph-spacing": "0px" }, text: B6JmuJVYc, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides({ Dy5SRIZr4: { children: /* @__PURE__ */ _jsx4(React4.Fragment, { children: /* @__PURE__ */ _jsx4(motion3.p, { className: "framer-styles-preset-1jaskim", "data-styles-preset": "a45QyXXVv", dir: "auto", style: { "--framer-text-alignment": "center", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-5875f752-ef62-4fd9-b6b6-15e2178edfb0, rgb(102, 102, 102)))" }, children: "Carefully curated essentials for every part of your daily routine." }) }) } }, baseVariant, gestureVariant) })] }) }) }) });
});
var css5 = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-LhgcM.framer-1rvjw4z, .framer-LhgcM .framer-1rvjw4z { display: block; }", ".framer-LhgcM.framer-ctovk7 { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; max-width: 600px; overflow: visible; padding: 0px; position: relative; width: 100%; }", ".framer-LhgcM .framer-wc9f6n, .framer-LhgcM .framer-1geuz5j { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }", ".framer-LhgcM.framer-v-n0olqc.framer-ctovk7 { align-content: center; align-items: center; }", ...css4, ...css3];
var FramerUtfoMhaNM = withCSS2(Component2, css5, "framer-LhgcM");
var UtfoMhaNM_default = FramerUtfoMhaNM;
FramerUtfoMhaNM.displayName = "Heading wrapper";
FramerUtfoMhaNM.defaultProps = { height: 94, width: 547 };
addPropertyControls4(FramerUtfoMhaNM, { variant: { options: ["jKyGvzrVE", "Dy5SRIZr4"], optionTitles: ["Left Content", "Center Content"], title: "Variant", type: ControlType7.Enum }, OHYGp3z41: { defaultValue: "Product Category", displayTextArea: false, title: "Title", type: ControlType7.String }, onOHYGp3z41Change: { changes: "OHYGp3z41", type: ControlType7.ChangeHandler }, B6JmuJVYc: { defaultValue: "Carefully curated essentials for every part of your daily routine.", displayTextArea: false, title: "Description", type: ControlType7.String }, onB6JmuJVYcChange: { changes: "B6JmuJVYc", type: ControlType7.ChangeHandler } });
addFonts2(FramerUtfoMhaNM, [{ explicitInter: true, fonts: [{ cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2", weight: "400" }] }, ...getFontsFromSharedStyle2(fonts3), ...getFontsFromSharedStyle2(fonts2)], { supportsExplicitInterCodegen: true });

// http-url:https://framerusercontent.com/modules/r5ol09GQgQNfwvxMMmHR/8ekn5wG1Cy7cW6JODcr5/Irn3FdZVi.js
var BadgeFonts = getFonts(HvAGEtW08_default);
var HeadingWrapperFonts = getFonts(UtfoMhaNM_default);
var SmartComponentScopedContainerWithFX = withFX2(SmartComponentScopedContainer);
var VideoFonts = getFonts(Video);
var CarouselFonts = getFonts(Carousel);
var cycleOrder2 = ["Rx4VOkbMM", "SNQlDTi2i", "pIRfLjakA"];
var serializationHash3 = "framer-wN5Dj";
var variantClassNames3 = { pIRfLjakA: "framer-v-1eim0y6", Rx4VOkbMM: "framer-v-eogfw8", SNQlDTi2i: "framer-v-sz1mp0" };
function addPropertyOverrides2(overrides, ...variants) {
  const nextOverrides = {};
  variants?.forEach((variant) => variant && Object.assign(nextOverrides, overrides[variant]));
  return nextOverrides;
}
var transition13 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" };
var animation2 = { opacity: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 0.9, skewX: 0, skewY: 0, x: 0, y: 80 };
var transition22 = { delay: 0.1, duration: 1.5, ease: [0.16, 1, 0.3, 1], type: "tween" };
var animation1 = { opacity: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 0.9, skewX: 0, skewY: 0, transition: transition22, x: 0, y: 80 };
var matchVariant = (...args) => {
  for (const arg of args) {
    if (arg && typeof arg === "string")
      return arg;
  }
  return void 0;
};
var animation22 = { opacity: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 150 };
var transition3 = { damping: 60, delay: 0, mass: 1, stiffness: 300, type: "spring" };
var animation3 = { opacity: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, transition: transition13, x: 0, y: 0 };
var Transition3 = ({ value, children }) => {
  const config = React5.useContext(MotionConfigContext3);
  const transition = value ?? config.transition;
  const contextValue = React5.useMemo(() => ({ ...config, transition }), [JSON.stringify(transition)]);
  return /* @__PURE__ */ _jsx5(MotionConfigContext3.Provider, { value: contextValue, children });
};
var humanReadableVariantMap2 = { Desktop: "Rx4VOkbMM", Phone: "pIRfLjakA", Tablet: "SNQlDTi2i" };
var Variants3 = motion4.create(React5.Fragment);
var getProps4 = ({ height, id, width, ...props }) => {
  return { ...props, variant: humanReadableVariantMap2[props.variant] ?? props.variant ?? "Rx4VOkbMM" };
};
var createLayoutDependency3 = (props, variants) => {
  if (props.layoutDependency)
    return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component3 = /* @__PURE__ */ React5.forwardRef(function(props, ref) {
  const fallbackRef = useRef7(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React5.useId();
  const { activeLocale, setLocale } = useLocaleInfo3();
  const componentViewport = useComponentViewport3();
  const { style, className: className4, layoutId, variant, ...restProps } = getProps4(props);
  const { baseVariant, classNames, clearLoadingGesture, gestureHandlers, gestureVariant, isLoading, setGestureState, setVariant, variants } = useVariantState3({ cycleOrder: cycleOrder2, defaultVariant: "Rx4VOkbMM", ref: refBinding, variant, variantClassNames: variantClassNames3 });
  const layoutDependency = createLayoutDependency3(props, variants);
  const sharedStyleClassNames = [];
  const scopingClassNames = cx3(serializationHash3, ...sharedStyleClassNames);
  return /* @__PURE__ */ _jsx5(LayoutGroup4, { id: layoutId ?? defaultLayoutId, children: /* @__PURE__ */ _jsx5(Variants3, { animate: variants, initial: false, children: /* @__PURE__ */ _jsx5(Transition3, { value: transition13, children: /* @__PURE__ */ _jsx5(motion4.div, { ...restProps, ...gestureHandlers, className: cx3(scopingClassNames, "framer-eogfw8", className4, classNames), "data-framer-name": "Desktop", layoutDependency, layoutId: "Reelspure__Rx4VOkbMM", ref: refBinding, style: { backgroundColor: "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))", ...style }, ...addPropertyOverrides2({ pIRfLjakA: { "data-framer-name": "Phone" }, SNQlDTi2i: { "data-framer-name": "Tablet" } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsxs4(motion4.div, { className: "framer-13ux5ik", "data-framer-name": "Container", layoutDependency, layoutId: "Reelspure__q11bYo1RN", children: [/* @__PURE__ */ _jsxs4(motion4.div, { className: "framer-12mdf82", "data-framer-name": "Main Heading Warpper", layoutDependency, layoutId: "Reelspure__HEmd1DxF6", children: [/* @__PURE__ */ _jsx5(ComponentViewportProvider, { height: 36, y: (componentViewport?.y || 0) + 80 + (((componentViewport?.height || 1066) - 160 - 406) / 2 + 0 + 0) + 0 + 0 + 0 + 0, ...addPropertyOverrides2({ pIRfLjakA: { y: (componentViewport?.y || 0) + 40 + (((componentViewport?.height || 1092) - 80 - 406) / 2 + 0 + 0) + 0 + 0 + 0 + 0 }, SNQlDTi2i: { y: (componentViewport?.y || 0) + 60 + (((componentViewport?.height || 1026) - 120 - 406) / 2 + 0 + 0) + 0 + 0 + 0 + 0 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx5(SmartComponentScopedContainer, { className: "framer-zea4mo-container", layoutDependency, layoutId: "Reelspure__xlXU3u1I5-container", nodeId: "xlXU3u1I5", rendersWithMotion: true, scopeId: "Irn3FdZVi", children: /* @__PURE__ */ _jsx5(HvAGEtW08_default, { height: "100%", id: "xlXU3u1I5", layoutId: "Reelspure__xlXU3u1I5", pI9ig_K7p: "Beauty Moments", style: { height: "100%" }, width: "100%" }) }) }), /* @__PURE__ */ _jsx5(ComponentViewportProvider, { height: 94, width: `min(min(${componentViewport?.width || "100vw"}, 1240px), 600px)`, y: (componentViewport?.y || 0) + 80 + (((componentViewport?.height || 1066) - 160 - 406) / 2 + 0 + 0) + 0 + 0 + 0 + 48, ...addPropertyOverrides2({ pIRfLjakA: { width: `min(min(min(${componentViewport?.width || "100vw"}, 1240px), 600px) - 40px, 600px)`, y: (componentViewport?.y || 0) + 40 + (((componentViewport?.height || 1092) - 80 - 406) / 2 + 0 + 0) + 0 + 0 + 0 + 48 }, SNQlDTi2i: { y: (componentViewport?.y || 0) + 60 + (((componentViewport?.height || 1026) - 120 - 406) / 2 + 0 + 0) + 0 + 0 + 0 + 48 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx5(SmartComponentScopedContainerWithFX, { __framer__animate: { transition: transition22 }, __framer__animateOnce: true, __framer__enter: animation2, __framer__exit: animation1, __framer__styleAppearEffectEnabled: true, __framer__threshold: 0.5, __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, className: "framer-joipwj-container", layoutDependency, layoutId: "Reelspure__G5EMb4vDR-container", nodeId: "G5EMb4vDR", rendersWithMotion: true, scopeId: "Irn3FdZVi", ...addPropertyOverrides2({ pIRfLjakA: { __framer__animate: { transition: transition3 }, __framer__enter: animation22, __framer__exit: animation3, __framer__threshold: 0 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx5(UtfoMhaNM_default, { B6JmuJVYc: "Watch and glow with LUMI\xC8R. From skincare rituals to behind-the-scenes moments - press play and discover real beauty in motion.", height: "100%", id: "G5EMb4vDR", layoutId: "Reelspure__G5EMb4vDR", OHYGp3z41: "Glow Reels \u2013 Featured Beauty Moments", style: { maxWidth: "100%", width: "100%" }, variant: matchVariant("Dy5SRIZr4"), width: "100%" }) }) })] }), /* @__PURE__ */ _jsx5(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx5(SmartComponentScopedContainerWithFX, { __framer__animate: { transition: transition22 }, __framer__animateOnce: true, __framer__enter: animation2, __framer__exit: animation1, __framer__styleAppearEffectEnabled: true, __framer__threshold: 0.5, __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, className: "framer-f8yure-container", isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "Reelspure__rdizNLmmX-container", nodeId: "rdizNLmmX", rendersWithMotion: true, scopeId: "Irn3FdZVi", ...addPropertyOverrides2({ pIRfLjakA: { __framer__animate: { transition: transition3 }, __framer__enter: animation22, __framer__exit: animation3, __framer__threshold: 0 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx5(Carousel, { align: "center", ariaLabel: "", arrowObject: { arrowFill: "rgba(0, 0, 0, 0.2)", arrowPadding: 20, arrowRadius: 40, arrowSize: 40, showMouseControls: true }, axis: true, borderRadius: 0, fadeObject: { fadeAlpha: 0, fadeContent: false, fadeInset: 0, fadeTransition: { damping: 60, delay: 0, mass: 1, stiffness: 500, type: "spring" }, fadeWidth: 25 }, gap: 10, height: "100%", id: "rdizNLmmX", layoutId: "Reelspure__rdizNLmmX", padding: 10, paddingBottom: 10, paddingLeft: 10, paddingPerSide: false, paddingRight: 10, paddingTop: 10, progressObject: { dotsActiveOpacity: 1, dotsBackground: "rgba(0, 0, 0, 0.2)", dotsBlur: 4, dotsFill: "rgb(255, 255, 255)", dotsGap: 10, dotsInset: 10, dotSize: 10, dotsOpacity: 0.5, dotsPadding: 10, dotsRadius: 50, showProgressDots: false, showScrollbar: false }, sizingObject: { heightInset: 0, heightRows: 2, heightType: "auto", widthColumns: 2, widthInset: 0, widthType: "auto" }, slots: [/* @__PURE__ */ _jsx5(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx5(SmartComponentScopedContainer, { className: "framer-574q80-container", "data-framer-name": "Reel 1", inComponentSlot: true, isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "Reelspure__uWz8_bAhY-container", name: "Reel 1", nodeId: "uWz8_bAhY", rendersWithMotion: true, scopeId: "Irn3FdZVi", children: /* @__PURE__ */ _jsx5(Video, { backgroundColor: "rgba(0, 0, 0, 0)", borderRadius: 20, bottomLeftRadius: 20, bottomRightRadius: 20, controls: false, height: "100%", id: "uWz8_bAhY", isMixedBorderRadius: false, layoutId: "Reelspure__uWz8_bAhY", loop: true, muted: true, name: "Reel 1", objectFit: "cover", playing: true, posterEnabled: true, srcFile: "https://framerusercontent.com/assets/k2E9UP34QKG9LHDS8MLF4NsEI3E.mp4", srcType: "Upload", srcUrl: "https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4", startTime: 0, style: { height: "100%", width: "100%" }, topLeftRadius: 20, topRightRadius: 20, volume: 25, width: "100%" }) }) }), /* @__PURE__ */ _jsx5(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx5(SmartComponentScopedContainer, { className: "framer-1fxmwrm-container", "data-framer-name": "Reel 2", inComponentSlot: true, isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "Reelspure__iwSzpQzxA-container", name: "Reel 2", nodeId: "iwSzpQzxA", rendersWithMotion: true, scopeId: "Irn3FdZVi", children: /* @__PURE__ */ _jsx5(Video, { backgroundColor: "rgba(0, 0, 0, 0)", borderRadius: 20, bottomLeftRadius: 20, bottomRightRadius: 20, controls: false, height: "100%", id: "iwSzpQzxA", isMixedBorderRadius: false, layoutId: "Reelspure__iwSzpQzxA", loop: true, muted: true, name: "Reel 2", objectFit: "cover", playing: true, posterEnabled: true, srcFile: "https://framerusercontent.com/assets/OEHZFE3PI9Yx8BylQhQzXMtCSA.mp4", srcType: "Upload", srcUrl: "https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4", startTime: 0, style: { height: "100%", width: "100%" }, topLeftRadius: 20, topRightRadius: 20, volume: 25, width: "100%" }) }) }), /* @__PURE__ */ _jsx5(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx5(SmartComponentScopedContainer, { className: "framer-18bd0t6-container", "data-framer-name": "Reel 3", inComponentSlot: true, isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "Reelspure__PZqopXIO4-container", name: "Reel 3", nodeId: "PZqopXIO4", rendersWithMotion: true, scopeId: "Irn3FdZVi", children: /* @__PURE__ */ _jsx5(Video, { backgroundColor: "rgba(0, 0, 0, 0)", borderRadius: 20, bottomLeftRadius: 20, bottomRightRadius: 20, controls: false, height: "100%", id: "PZqopXIO4", isMixedBorderRadius: false, layoutId: "Reelspure__PZqopXIO4", loop: true, muted: true, name: "Reel 3", objectFit: "cover", playing: true, posterEnabled: true, srcFile: "https://framerusercontent.com/assets/d2uBJBkNPdim6FZ0ticvWWsGnCg.mp4", srcType: "Upload", srcUrl: "https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4", startTime: 0, style: { height: "100%", width: "100%" }, topLeftRadius: 20, topRightRadius: 20, volume: 25, width: "100%" }) }) }), /* @__PURE__ */ _jsx5(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx5(SmartComponentScopedContainer, { className: "framer-1ox304r-container", "data-framer-name": "Reel 4", inComponentSlot: true, isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "Reelspure__vXJ6jMTxm-container", name: "Reel 4", nodeId: "vXJ6jMTxm", rendersWithMotion: true, scopeId: "Irn3FdZVi", children: /* @__PURE__ */ _jsx5(Video, { backgroundColor: "rgba(0, 0, 0, 0)", borderRadius: 20, bottomLeftRadius: 20, bottomRightRadius: 20, controls: false, height: "100%", id: "vXJ6jMTxm", isMixedBorderRadius: false, layoutId: "Reelspure__vXJ6jMTxm", loop: true, muted: true, name: "Reel 4", objectFit: "cover", playing: true, posterEnabled: true, srcFile: "https://framerusercontent.com/assets/Gq51E9s73cEYTX2JkgRHtW6qRQ.mp4", srcType: "Upload", srcUrl: "https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4", startTime: 0, style: { height: "100%", width: "100%" }, topLeftRadius: 20, topRightRadius: 20, volume: 25, width: "100%" }) }) }), /* @__PURE__ */ _jsx5(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx5(SmartComponentScopedContainer, { className: "framer-il2qqo-container", "data-framer-name": "Reel 5", inComponentSlot: true, isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "Reelspure__G3TJ2qMhU-container", name: "Reel 5", nodeId: "G3TJ2qMhU", rendersWithMotion: true, scopeId: "Irn3FdZVi", children: /* @__PURE__ */ _jsx5(Video, { backgroundColor: "rgba(0, 0, 0, 0)", borderRadius: 20, bottomLeftRadius: 20, bottomRightRadius: 20, controls: false, height: "100%", id: "G3TJ2qMhU", isMixedBorderRadius: false, layoutId: "Reelspure__G3TJ2qMhU", loop: true, muted: true, name: "Reel 5", objectFit: "cover", playing: true, posterEnabled: true, srcFile: "https://framerusercontent.com/assets/uQzQNJJkjriVff9s1gcgpswgjZ8.mp4", srcType: "Upload", srcUrl: "https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4", startTime: 0, style: { height: "100%", width: "100%" }, topLeftRadius: 20, topRightRadius: 20, volume: 25, width: "100%" }) }) })], snapObject: { fluid: false, snap: true, snapEdge: "center" }, style: { width: "100%" }, width: "100%" }) }) })] }) }) }) }) });
});
var css6 = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-wN5Dj.framer-1iyi4hl, .framer-wN5Dj .framer-1iyi4hl { display: block; }", ".framer-wN5Dj.framer-eogfw8 { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: center; overflow: visible; padding: 80px 0px 80px 0px; position: relative; width: 100%; }", ".framer-wN5Dj .framer-13ux5ik { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: center; max-width: 1240px; overflow: visible; padding: 0px; position: relative; width: 100%; }", ".framer-wN5Dj .framer-12mdf82 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; max-width: 600px; overflow: visible; padding: 0px 20px 0px 20px; position: relative; width: 100%; }", ".framer-wN5Dj .framer-zea4mo-container { flex: none; height: 36px; position: relative; width: auto; }", ".framer-wN5Dj .framer-joipwj-container { flex: none; height: auto; max-width: 600px; position: relative; width: 100%; }", ".framer-wN5Dj .framer-f8yure-container { flex: none; height: auto; position: relative; width: 100%; }", ".framer-wN5Dj .framer-574q80-container, .framer-wN5Dj .framer-1fxmwrm-container, .framer-wN5Dj .framer-18bd0t6-container, .framer-wN5Dj .framer-1ox304r-container, .framer-wN5Dj .framer-il2qqo-container { height: 600px; position: relative; width: 333px; }", ".framer-wN5Dj.framer-v-sz1mp0.framer-eogfw8 { padding: 60px 0px 60px 0px; width: 100%; }", ".framer-wN5Dj.framer-v-1eim0y6.framer-eogfw8 { padding: 40px 0px 40px 0px; width: 100%; }", ".framer-wN5Dj.framer-v-1eim0y6 .framer-12mdf82 { padding: 0px 20px 0px 20px; }"];
var FramerIrn3FdZVi = withCSS3(Component3, css6, "framer-wN5Dj");
var Irn3FdZVi_default = FramerIrn3FdZVi;
FramerIrn3FdZVi.displayName = "Reels pure";
FramerIrn3FdZVi.defaultProps = { height: 1066, width: 1200 };
addPropertyControls5(FramerIrn3FdZVi, { variant: { options: ["Rx4VOkbMM", "SNQlDTi2i", "pIRfLjakA"], optionTitles: ["Desktop", "Tablet", "Phone"], title: "Variant", type: ControlType8.Enum } });
addFonts3(FramerIrn3FdZVi, [{ explicitInter: true, fonts: [] }, ...BadgeFonts, ...HeadingWrapperFonts, ...VideoFonts, ...CarouselFonts], { supportsExplicitInterCodegen: true });
FramerIrn3FdZVi.loader = { load: (props, context) => {
  const locale = context.locale;
  return Promise.allSettled([forwardLoader(HvAGEtW08_default, {}, context), forwardLoader(UtfoMhaNM_default, {}, context)]);
} };
var __FramerMetadata__ = { "exports": { "default": { "type": "reactComponent", "name": "FramerIrn3FdZVi", "slots": [], "annotations": { "framerDisplayContentsDiv": "false", "framerImmutableVariables": "true", "framerIntrinsicWidth": "1200", "framerCanvasComponentVariantDetails": '{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"SNQlDTi2i":{"layout":["fixed","auto"]},"pIRfLjakA":{"layout":["fixed","auto"]}}}', "framerIntrinsicHeight": "1066", "framerAutoSizeImages": "true", "framerContractVersion": "1", "framerComponentViewportWidth": "true", "framerColorSyntax": "true" } }, "Props": { "type": "tsType", "annotations": { "framerContractVersion": "1" } }, "__FramerMetadata__": { "type": "variable" } } };
export {
  __FramerMetadata__,
  Irn3FdZVi_default as default
};
