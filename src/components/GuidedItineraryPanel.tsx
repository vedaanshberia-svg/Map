import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Compass,
  Crosshair,
  Navigation,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import type { GeolocationStatus, LiveGpsPosition } from '../hooks/useGeolocation';
import type { GuidedNavigationResult } from '../utils/itinerary';
import type { ArrivalEvaluationResult, GroupThemeSpec } from '../utils/navigationEngine';
import type { ComputedCampusRoute } from '../utils/pathfinding';

export interface GuidedItineraryPanelProps {
  groupTheme: GroupThemeSpec;
  guided: GuidedNavigationResult;
  activeRoute: ComputedCampusRoute | null;
  gpsStatus: GeolocationStatus;
  gpsPosition: LiveGpsPosition | null;
  onCampus: boolean;
  arrivalEval: ArrivalEvaluationResult | null;
  isManualOverride: boolean;
  manualPlaceName: string | null;
  onEnableGps: () => void;
  onResumeAutoGuide: () => void;
}

export const GuidedItineraryPanel: React.FC<GuidedItineraryPanelProps> = ({
  groupTheme,
  guided,
  activeRoute,
  gpsStatus,
  gpsPosition,
  onCampus,
  arrivalEval,
  isManualOverride,
  manualPlaceName,
  onEnableGps,
  onResumeAutoGuide,
}) => {
  const [expanded, setExpanded] = useState(() =>
    typeof window === 'undefined' ? true : window.innerWidth >= 640,
  );

  const badgeColors =
    groupTheme.routeMode === 'red'
      ? {
          border: 'border-red-300 dark:border-red-400/50',
          headerBg: 'bg-red-600 text-white',
          pill: 'bg-red-50 text-red-900 border-red-200 dark:bg-red-950/80 dark:text-red-200 dark:border-red-400/40',
          btn: 'bg-red-600 hover:bg-red-500 text-white',
        }
      : groupTheme.routeMode === 'blue'
        ? {
            border: 'border-blue-300 dark:border-blue-400/50',
            headerBg: 'bg-blue-600 text-white',
            pill: 'bg-blue-50 text-blue-900 border-blue-200 dark:bg-blue-950/80 dark:text-blue-200 dark:border-blue-400/40',
            btn: 'bg-blue-600 hover:bg-blue-500 text-white',
          }
        : {
            border: 'border-green-300 dark:border-emerald-400/50',
            headerBg: 'bg-green-600 text-white',
            pill: 'bg-green-50 text-green-900 border-green-200 dark:bg-emerald-950/80 dark:text-emerald-200 dark:border-emerald-400/40',
            btn: 'bg-green-600 hover:bg-green-500 text-white',
          };

  return (
    <aside
      data-testid="guided-itinerary-panel"
      data-guided-phase={guided.phase}
      data-guided-target={guided.targetPlaceId ?? ''}
      aria-label="Active Campus Navigation"
      className={`pointer-events-auto fixed bottom-14 left-2.5 z-20 w-[min(370px,calc(100vw-1.25rem))] rounded-xl border ${badgeColors.border} bg-white/95 text-slate-900 shadow-2xl sm:bottom-4 sm:left-4 dark:bg-[#14153f]/95 dark:text-slate-100`}
    >
      {/* Clean Group Header (Zero Clocks/Schedules Visible) */}
      <div className={`flex items-center justify-between gap-2 rounded-t-[11px] px-3 py-2 ${badgeColors.headerBg}`}>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-xs font-extrabold tracking-tight">
            <Navigation className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{groupTheme.label}</span>
          </div>
          <p className="truncate text-[10px] font-medium text-white/90">
            {groupTheme.gradeLabel}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-label={expanded ? 'Minimize navigation card' : 'Expand navigation card'}
          className="cursor-pointer rounded-md bg-white/15 p-1 text-white transition-colors hover:bg-white/25"
        >
          {expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
        </button>
      </div>

      {/* Slim Compact Strip when collapsed */}
      {!expanded && (
        <div className="flex items-center justify-between gap-2 px-3 py-2 text-[11px]">
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="min-w-0 flex-1 cursor-pointer text-left"
          >
            <span className="block truncate font-bold text-slate-900 dark:text-white">
              {guided.headline}
            </span>
          </button>
          {(!gpsPosition || gpsStatus === 'idle' || gpsStatus === 'denied') && (
            <button
              type="button"
              data-testid="enable-gps-btn"
              onClick={onEnableGps}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md bg-amber-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-amber-500"
            >
              <Crosshair className="h-3 w-3" />
              <span>{gpsStatus === 'prompting' ? 'Locating…' : 'Enable GPS'}</span>
            </button>
          )}
        </div>
      )}

      {/* Body */}
      {expanded && (
        <div className="space-y-2.5 p-3 text-xs">
          {(!gpsPosition || gpsStatus === 'idle' || gpsStatus === 'denied') && (
            <div
              data-testid="enable-gps-banner"
              className="flex items-center justify-between gap-2 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-2 text-[11px] text-amber-950 dark:border-amber-400/50 dark:bg-amber-950/70 dark:text-amber-100"
            >
              <div className="flex min-w-0 items-center gap-1.5">
                <Compass className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-300" />
                <span className="font-semibold">
                  {gpsStatus === 'denied'
                    ? 'Location blocked in browser settings'
                    : 'Enable device GPS to track & auto-advance'}
                </span>
              </div>
              <button
                type="button"
                data-testid="enable-gps-btn"
                onClick={onEnableGps}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md bg-amber-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-amber-500"
              >
                <Crosshair className="h-3 w-3" />
                <span>{gpsStatus === 'prompting' ? 'Locating…' : 'Enable GPS'}</span>
              </button>
            </div>
          )}

          {arrivalEval?.gpsQualityBlocked && (
            <div
              data-testid="gps-accuracy-warning"
              className="flex items-start gap-2 rounded-lg border border-orange-300 bg-orange-50 px-2.5 py-2 text-[11px] text-orange-950 dark:border-orange-400/50 dark:bg-orange-950/70 dark:text-orange-100"
            >
              <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-600 dark:text-orange-300" />
              <span>
                Move outdoors under open sky to lock pinpoint GPS (≤3.0m) for arrival confirmation.
              </span>
            </div>
          )}

          {isManualOverride && manualPlaceName && (
            <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] dark:border-indigo-500/40 dark:bg-[#0e1233]">
              <span className="truncate font-semibold text-slate-700 dark:text-indigo-100">
                Previewing route to {manualPlaceName}
              </span>
              <button
                type="button"
                data-testid="resume-auto-guide-btn"
                onClick={onResumeAutoGuide}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[10px] font-bold ${badgeColors.btn}`}
              >
                <RotateCcw className="h-3 w-3" />
                <span>Resume Auto Guide</span>
              </button>
            </div>
          )}

          {/* Active Path Only */}
          <div className={`rounded-lg border p-2.5 ${badgeColors.pill}`}>
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[10px] font-bold tracking-wider uppercase opacity-80">
                  {guided.phase === 'registration'
                    ? 'Required Check-In'
                    : guided.phase === 'dispersal'
                      ? 'Campus Exit'
                      : 'Active Path'}
                </div>
                <h2 className="mt-0.5 text-sm font-extrabold">{guided.headline}</h2>
              </div>
              {activeRoute && !isManualOverride && (
                <span className="shrink-0 rounded-md bg-white/80 px-2 py-0.5 text-[10px] font-bold text-slate-900 dark:bg-black/30 dark:text-white">
                  {Math.round(activeRoute.totalMeters)} m · ~{activeRoute.estimatedWalkMinutes} min
                </span>
              )}
            </div>
            <p className="mt-1 text-[11px] leading-snug opacity-90">{guided.detail}</p>
            {!onCampus && gpsPosition && (
              <p className="mt-1.5 text-[10px] font-semibold">
                Outside campus — Main Gate entry path preview active.
              </p>
            )}
          </div>
        </div>
      )}
    </aside>
  );
};
