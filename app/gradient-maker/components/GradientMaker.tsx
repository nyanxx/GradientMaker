"use client";
import { gradientMaker, GradientMeta } from "@nyanxx/gradient-maker";
import { useReducer } from "react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Input } from "@/components/ui/input";
import { Copy } from "lucide-react";
import { copyText } from "@/lib/utils";

type Stop = { id: string } & GradientMeta["colors"][number];

type GradientMetaFrontend = {
  type: GradientMeta["type"];
  angle: GradientMeta["rotation"];
  stops: Stop[];
};

type Action =
  | { type: "updateType"; payload: GradientMetaFrontend["type"] }
  | { type: "updateAngle"; payload: number }
  | {
      type: "updateStop";
      payload: {
        i: number;
        key: "color" | "position";
        val:
          | GradientMeta["colors"][number]["color"]
          | GradientMeta["colors"][number]["position"];
      };
    }
  | {
      type: "addStop";
      payload: { id: string; color: string; position: number };
    }
  | { type: "removeStop"; payload: number };

const initialState: GradientMetaFrontend = {
  type: "linear",
  angle: 315,
  stops: [
    { id: crypto.randomUUID(), color: "#FB6947", position: 21 },
    { id: crypto.randomUUID(), color: "#F89B29", position: 42 },
  ],
};

export default function GradientMaker() {
  const [state, dispatch] = useReducer(
    (prev: GradientMetaFrontend, action: Action): GradientMetaFrontend => {
      switch (action.type) {
        case "updateType":
          return { ...prev, type: action.payload };

        case "updateAngle":
          return { ...prev, angle: action.payload };

        case "updateStop": {
          const { i, key, val } = action.payload;
          const stops = [...prev.stops];
          stops[i] = { ...stops[i], [key]: val };
          return { ...prev, stops };
        }

        case "addStop":
          return {
            ...prev,
            stops: [...prev.stops, action.payload],
          };

        case "removeStop":
          return {
            ...prev,
            stops: prev.stops.filter((_, idx) => idx !== action.payload),
          };

        default:
          return prev;
      }
    },
    initialState,
  );

  function getPreviewCss() {
    const { stops, type, angle } = state;
    if (!stops.length) return "";

    const colorStops = stops.map((s) => `${s.color} ${s.position}%`).join(", ");

    return type === "linear"
      ? `linear-gradient(${angle}deg, ${colorStops})`
      : `radial-gradient(circle, ${colorStops})`;
  }

  const result = gradientMaker({
    type: state.type,
    rotation: state.angle,
    colors: state.stops,
  });

  return (
    <main className="min-w-75 ">
      <div className="py-6">
        {/* Preview */}
        <Label className="text-md font-semibold mb-2 block">Live Preview</Label>
        <p className="text-xs text-zinc-500 mb-2">
          Your gradient updates in real time as you tweak settings.
        </p>
        <div
          className="w-full h-48 rounded-lg border mb-6 transition"
          style={{ background: getPreviewCss() }}
        />

        {/* Controls */}
        <div className="flex gap-4 mb-6">
          {/* Type */}
          <div className="flex flex-col gap-1.5 flex-1">
            <Label className="text-md font-semibold">Gradient Type</Label>
            <p className="text-xs text-zinc-500">
              Choose how the gradient is rendered.
            </p>

            <ButtonGroup>
              <Button
                className={`flex-1 py-1 text-sm hover:text-gray-50 ${
                  state.type === "linear" ? "" : "bg-gray-200 text-zinc-800"
                }`}
                onClick={() =>
                  dispatch({ type: "updateType", payload: "linear" })
                }
              >
                Linear
              </Button>
              <Button
                className={`flex-1 py-1 text-sm hover:text-gray-50 ${
                  state.type === "radial" ? "" : "bg-gray-200 text-zinc-800"
                }`}
                onClick={() =>
                  dispatch({ type: "updateType", payload: "radial" })
                }
              >
                Radial
              </Button>
            </ButtonGroup>
          </div>

          {/* Angle */}
          <div className="flex flex-col gap-1.5 flex-1">
            <Label htmlFor="id" className="text-md font-semibold">
              Angle
            </Label>
            <p className="text-xs text-zinc-500">
              Controls direction (disabled for radial gradients).
            </p>
            <div className="flex items-center gap-2">
              <Input
                id="angle"
                type="range"
                min="0"
                max="360"
                value={state.angle}
                onChange={(e) =>
                  dispatch({
                    type: "updateAngle",
                    payload: +e.target.value,
                  })
                }
                className="flex-1 px-0 "
                disabled={state.type === "radial"}
              />
              <span className="text-sm w-10 text-right">{state.angle}°</span>
            </div>
          </div>
        </div>

        {/* Stops */}
        <div className="mb-6">
          <Label className="text-md font-semibold mb-2">Color Stops</Label>
          <p className="text-xs text-zinc-500 mb-2">
            Define colors and their positions in the gradient.
          </p>

          {state.stops.map((stop, i) => (
            <div key={stop.id} className="flex items-center gap-2 mb-2">
              <div
                // fix css
                className={`relative flex items-center justify-center w-8 h-8 overflow-hidden border-2 border-gray-200 rounded-full shadow-sm hover:border-[${stop.color}] transition-all cursor-pointer focus-within:ring-2 focus-within:ring-[${stop.color}] `}
              >
                <Input
                  id="color-picker"
                  className="absolute w-[150%] h-[150%] cursor-pointer border-none p-0 bg-transparent appearance-none"
                  type="color"
                  value={stop.color}
                  onChange={(e) =>
                    dispatch({
                      type: "updateStop",
                      payload: {
                        i,
                        key: "color",
                        val: e.target.value,
                      },
                    })
                  }
                />
              </div>
              <span className="text-xs font-mono w-20">{stop.color}</span>

              <Input
                // type="number"
                type="range"
                value={stop.position}
                min={0}
                max={100}
                onChange={(e) =>
                  dispatch({
                    type: "updateStop",
                    payload: {
                      i,
                      key: "position",
                      val: +e.target.value,
                    },
                  })
                }
                className="w-16 flex-1 px-0"
              />

              <span>%</span>

              {state.stops.length > 1 && (
                <Button
                  variant={"destructive"}
                  onClick={() => dispatch({ type: "removeStop", payload: i })}
                  className=" scale-80 font-semibold"
                >
                  Remove
                </Button>
              )}
            </div>
          ))}

          <Button
            size={"sm"}
            type="button"
            onClick={() =>
              dispatch({
                type: "addStop",
                payload: {
                  id: crypto.randomUUID(),
                  color: "#ffffff",
                  position: 100,
                },
              })
            }
            className="mt-2 text-sm"
          >
            + Add Stop
          </Button>
        </div>

        {/* Output */}
        <div>
          <Label className="text-md font-semibold mb-2">Export CSS</Label>
          <p className="text-xs text-zinc-500 mb-2">
            Copy ready-to-use CSS for different browser support.
          </p>

          {!result && (
            <p className="text-sm text-red-700">
              Adjust the controls to generate CSS.
            </p>
          )}

          {result && (
            <div className="space-y-3 mt-2 text-sm">
              {[
                ["Fallback", result.fallback],
                ["Standard", result.standard],
                ["-webkit-", result.webkit],
                ["-moz-", result.moz],
                ["IE filter", result.filter],
              ].map(([label, val]) => (
                <div key={label} className="border p-2 rounded">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold">{label}</span>
                    <Button
                      title="Copy to clipboard"
                      variant={"outline"}
                      size={"sm"}
                      onClick={() => copyText(val as string)}
                      className="text-xs p-2 rounded-full scale-75"
                    >
                      {/* Copy co */}
                      <Copy className="scale-120" />
                    </Button>
                  </div>
                  <div className="font-mono text-xs break-all bg-[#e8e8e9cb] py-2 px-4 rounded-xs">
                    <code>{val}</code>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <p className="text-xs text-center text-zinc-400 mt-8">
          Built for developers who don&apos;t want to write gradients by hand.
        </p>
      </div>
    </main>
  );
}
