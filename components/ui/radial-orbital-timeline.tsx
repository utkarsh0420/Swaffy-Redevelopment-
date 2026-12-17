"use client";
import { useState, useEffect, useRef } from "react";
import { ArrowRight, Link, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SwaffyLogo } from "@/components/swaffy-logo";
import { cn } from "@/lib/utils";

export interface TimelineItem {
  id: number;
  title: string;
  date: string;
  content: string;
  category: string;
  icon: React.ElementType;
  relatedIds: number[];
  status: "completed" | "in-progress" | "pending";
  energy: number;
}

interface RadialOrbitalTimelineProps {
  timelineData: TimelineItem[];
  className?: string;
  radius?: number;
  showCard?: boolean;
}

export default function RadialOrbitalTimeline({
  timelineData,
  className,
  radius = 200,
  showCard = true,
}: RadialOrbitalTimelineProps) {
  const [expandedItems, setExpandedItems] = useState<Record<number, boolean>>(
    {}
  );
  const [viewMode] = useState<"orbital">("orbital");
  const [rotationAngle, setRotationAngle] = useState<number>(0);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [pulseEffect, setPulseEffect] = useState<Record<number, boolean>>({});
  const [centerOffset] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const [activeNodeId, setActiveNodeId] = useState<number | null>(null);
  const [effectiveRadius, setEffectiveRadius] = useState<number>(radius);
  const containerRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<number, HTMLDivElement | null>>({});

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateRadius = () => {
      const width = el.clientWidth;
      if (width > 0 && width < 380) {
        setEffectiveRadius(Math.max(95, Math.min(radius, Math.floor((width - 96) / 2))));
      } else {
        setEffectiveRadius(radius);
      }
    };

    updateRadius();
    const observer = new ResizeObserver(updateRadius);
    observer.observe(el);
    return () => observer.disconnect();
  }, [radius]);

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === containerRef.current || e.target === orbitRef.current) {
      setExpandedItems({});
      setActiveNodeId(null);
      setPulseEffect({});
      setAutoRotate(true);
    }
  };

  const toggleItem = (id: number) => {
    setExpandedItems((prev) => {
      const newState = { ...prev };
      Object.keys(newState).forEach((key) => {
        if (parseInt(key) !== id) {
          newState[parseInt(key)] = false;
        }
      });

      newState[id] = !prev[id];

      if (!prev[id]) {
        setActiveNodeId(id);
        setAutoRotate(false);

        const relatedItems = getRelatedItems(id);
        const newPulseEffect: Record<number, boolean> = {};
        relatedItems.forEach((relId) => {
          newPulseEffect[relId] = true;
        });
        setPulseEffect(newPulseEffect);

        centerViewOnNode(id);
      } else {
        setActiveNodeId(null);
        setAutoRotate(true);
        setPulseEffect({});
      }

      return newState;
    });
  };

  useEffect(() => {
    let rotationTimer: ReturnType<typeof setInterval>;

    if (autoRotate && viewMode === "orbital") {
      rotationTimer = setInterval(() => {
        setRotationAngle((prev) => {
          const newAngle = (prev + 0.3) % 360;
          return Number(newAngle.toFixed(3));
        });
      }, 50);
    }

    return () => {
      if (rotationTimer) {
        clearInterval(rotationTimer);
      }
    };
  }, [autoRotate, viewMode]);

  const centerViewOnNode = (nodeId: number) => {
    if (viewMode !== "orbital" || !nodeRefs.current[nodeId]) return;

    const nodeIndex = timelineData.findIndex((item) => item.id === nodeId);
    const totalNodes = timelineData.length;
    const targetAngle = (nodeIndex / totalNodes) * 360;

    setRotationAngle(270 - targetAngle);
  };

  const calculateNodePosition = (index: number, total: number) => {
    const angle = ((index / total) * 360 + rotationAngle) % 360;
    const radian = (angle * Math.PI) / 180;

    const x = Number((effectiveRadius * Math.cos(radian) + centerOffset.x).toFixed(2));
    const y = Number((effectiveRadius * Math.sin(radian) + centerOffset.y).toFixed(2));

    const zIndex = Math.round(100 + 50 * Math.cos(radian));
    const opacity = 1;

    return { x, y, angle, zIndex, opacity };
  };

  const getRelatedItems = (itemId: number): number[] => {
    const currentItem = timelineData.find((item) => item.id === itemId);
    return currentItem ? currentItem.relatedIds : [];
  };

  const isRelatedToActive = (itemId: number): boolean => {
    if (!activeNodeId) return false;
    const relatedItems = getRelatedItems(activeNodeId);
    return relatedItems.includes(itemId);
  };

  const getStatusStyles = (status: TimelineItem["status"]): string => {
    switch (status) {
      case "completed":
        return "text-sky-700 bg-sky-500/10 border-sky-500/30 dark:text-[#38bdf8] dark:bg-[#38bdf8]/10 dark:border-[#38bdf8]/30";
      case "in-progress":
        return "text-white bg-[#2563eb] border-[#38bdf8]/40";
      case "pending":
        return "text-slate-600 bg-slate-100 border-slate-200 dark:text-slate-300 dark:bg-[#161f30] dark:border-white/15";
      default:
        return "text-slate-600 bg-slate-100 border-slate-200 dark:text-slate-300 dark:bg-[#161f30] dark:border-white/15";
    }
  };

  return (
    <div
      className={cn(
        "w-full min-h-[400px] h-[100dvh] flex flex-col items-center justify-center bg-slate-50 dark:bg-[#090d14] overflow-visible",
        className
      )}
      ref={containerRef}
      onClick={handleContainerClick}
    >
      <div className="relative w-full max-w-4xl h-full flex items-center justify-center">
        <div
          className="absolute w-full h-full flex items-center justify-center"
          ref={orbitRef}
          style={{
            perspective: "1000px",
            transform: `translate(${centerOffset.x}px, ${centerOffset.y}px)`,
          }}
        >
          <div className="absolute w-14 h-14 rounded-full bg-gradient-to-br from-[#38bdf8] via-[#2563eb] to-[#17185b] shadow-[0_0_28px_rgba(37,99,235,0.4)] flex items-center justify-center z-10">
            <div className="absolute w-20 h-20 rounded-full border border-[#38bdf8]/30 animate-ping opacity-70"></div>
            <div
              className="absolute w-24 h-24 rounded-full border border-[#2563eb]/20 animate-ping opacity-50"
              style={{ animationDelay: "0.5s" }}
            ></div>
            <div className="w-12 h-12 rounded-full bg-white/95 dark:bg-[#090d14]/90 border border-slate-200 dark:border-white/15 backdrop-blur-md flex items-center justify-center">
              <SwaffyLogo variant="mark" size="sm" />
            </div>
          </div>

          <div
            className="absolute rounded-full border border-[#38bdf8]/30 shadow-[0_0_24px_rgba(56,189,248,0.08)] pointer-events-none"
            style={{
              width: `${effectiveRadius * 2}px`,
              height: `${effectiveRadius * 2}px`,
            }}
          ></div>

          {timelineData.map((item, index) => {
            const position = calculateNodePosition(index, timelineData.length);
            const isExpanded = expandedItems[item.id];
            const isRelated = isRelatedToActive(item.id);
            const isPulsing = pulseEffect[item.id];
            const Icon = item.icon;

            const nodeStyle = {
              transform: `translate(${position.x}px, ${position.y}px)`,
              zIndex: isExpanded ? 200 : position.zIndex,
              opacity: isExpanded ? 1 : position.opacity,
            };

            return (
              <div
                key={item.id}
                ref={(el) => {
                  nodeRefs.current[item.id] = el;
                }}
                className="absolute transition-all duration-700 cursor-pointer"
                style={nodeStyle}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleItem(item.id);
                }}
              >
                <div
                  className={`absolute rounded-full -inset-1 ${
                    isPulsing ? "animate-pulse duration-1000" : ""
                  }`}
                  style={{
                    background: `radial-gradient(circle, rgba(56,189,248,0.2) 0%, rgba(37,99,235,0) 70%)`,
                    width: `${item.energy * 0.5 + 40}px`,
                    height: `${item.energy * 0.5 + 40}px`,
                    left: `-${(item.energy * 0.5 + 40 - 40) / 2}px`,
                    top: `-${(item.energy * 0.5 + 40 - 40) / 2}px`,
                  }}
                ></div>

                <div
                  className={`
                  w-11 h-11 rounded-full flex items-center justify-center
                  ${
                    isExpanded
                      ? "bg-[#2563eb] text-white"
                      : isRelated
                      ? "bg-blue-50 text-sky-600 dark:bg-[#161f30] dark:text-[#38bdf8]"
                      : "bg-white text-sky-600 dark:bg-[#0c121e] dark:text-[#38bdf8]"
                  }
                  border-2 
                  ${
                    isExpanded
                      ? "border-[#38bdf8] shadow-lg shadow-[#38bdf8]/35"
                      : isRelated
                      ? "border-sky-500/80 dark:border-[#38bdf8]/80 animate-pulse"
                      : "border-sky-500/40 dark:border-[#38bdf8]/40 shadow-[0_0_20px_rgba(37,99,235,0.14)] dark:shadow-[0_0_20px_rgba(37,99,235,0.22)] hover:border-sky-500/80 dark:hover:border-[#38bdf8]/80"
                  }
                  transition-all duration-300 transform
                  ${isExpanded ? "scale-125" : ""}
                `}
                >
                  <Icon size={18} />
                </div>

                <div
                  className={`
                  absolute top-[52px] left-1/2 -translate-x-1/2 whitespace-nowrap
                  px-2.5 py-0.5 rounded-full border backdrop-blur-md
                  text-xs font-semibold tracking-wide
                  transition-all duration-300
                  ${
                    isExpanded
                      ? "bg-[#2563eb]/90 border-[#38bdf8]/60 text-white scale-110 shadow-md"
                      : "bg-white/95 border-slate-200 text-slate-900 dark:bg-[#0c121e]/95 dark:border-white/[0.14] dark:text-white shadow-sm"
                  }
                `}
                >
                  {item.title}
                </div>

                {showCard && isExpanded && (
                  <Card className="absolute top-20 left-1/2 -translate-x-1/2 w-[min(16rem,calc(100vw-2rem))] bg-white/95 dark:bg-[#101622]/95 backdrop-blur-xl border-slate-200 dark:border-white/[0.14] shadow-2xl shadow-slate-900/10 dark:shadow-[#2563eb]/15 overflow-visible">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-px h-3 bg-sky-500/50 dark:bg-[#38bdf8]/50"></div>
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-center">
                        <Badge
                          className={`px-2 text-xs ${getStatusStyles(
                            item.status
                          )}`}
                        >
                          {item.status === "completed"
                            ? "COMPLETE"
                            : item.status === "in-progress"
                            ? "IN PROGRESS"
                            : "PENDING"}
                        </Badge>
                        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                          {item.date}
                        </span>
                      </div>
                      <CardTitle className="text-sm mt-2 text-slate-900 dark:text-white">
                        {item.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-xs text-slate-600 dark:text-slate-300">
                      <p>{item.content}</p>

                      <div className="mt-4 pt-3 border-t border-slate-200 dark:border-white/10">
                        <div className="flex justify-between items-center text-xs mb-1">
                          <span className="flex items-center text-slate-600 dark:text-slate-300">
                            <Zap size={10} className="mr-1 text-sky-600 dark:text-[#38bdf8]" />
                            Energy Level
                          </span>
                          <span className="font-mono text-slate-900 dark:text-white">{item.energy}%</span>
                        </div>
                        <div className="w-full h-1 bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#2563eb] to-[#38bdf8]"
                            style={{ width: `${item.energy}%` }}
                          ></div>
                        </div>
                      </div>

                      {item.relatedIds.length > 0 && (
                        <div className="mt-4 pt-3 border-t border-slate-200 dark:border-white/10">
                          <div className="flex items-center mb-2">
                            <Link size={10} className="text-sky-600 dark:text-[#38bdf8] mr-1" />
                            <h4 className="text-xs uppercase tracking-wider font-medium text-slate-500 dark:text-slate-400">
                              Connected Nodes
                            </h4>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {item.relatedIds.map((relatedId) => {
                              const relatedItem = timelineData.find(
                                (i) => i.id === relatedId
                              );
                              return (
                                <Button
                                  key={relatedId}
                                  variant="outline"
                                  size="sm"
                                  className="flex items-center h-6 px-2 py-0 text-xs rounded-md border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-slate-900 dark:border-white/15 dark:bg-[#090d14]/70 dark:hover:bg-[#161f30] dark:hover:border-[#38bdf8]/40 dark:text-slate-200 dark:hover:text-white transition-all"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleItem(relatedId);
                                  }}
                                >
                                  {relatedItem?.title}
                                  <ArrowRight
                                    size={8}
                                    className="ml-1 text-slate-400 dark:text-white/60"
                                  />
                                </Button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
