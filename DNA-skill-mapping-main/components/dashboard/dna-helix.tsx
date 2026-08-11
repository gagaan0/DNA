"use client"

import { useEffect, useRef, useState } from "react"
import * as d3 from "d3"
import type { Skill } from "@/lib/types"

type HoverInfo = { skill: Skill; x: number; y: number } | null

const CATEGORY_COLORS: Record<Skill["category"], string> = {
  Technical: "var(--neon-blue)",
  "AI/ML": "var(--neon-purple)",
  Data: "var(--neon-cyan)",
  Soft: "var(--chart-4)",
  Tools: "var(--chart-5)",
}

export function DnaHelix({ skills }: { skills: Skill[] }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const [hover, setHover] = useState<HoverInfo>(null)
  const [size, setSize] = useState({ w: 900, h: 620 })

  // Responsive sizing
  useEffect(() => {
    if (!containerRef.current) return
    const el = containerRef.current
    const ro = new ResizeObserver((entries) => {
      const cr = entries[0].contentRect
      const w = Math.max(320, cr.width)
      const h = Math.max(480, Math.min(720, skills.length * 58 + 80))
      setSize({ w, h })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [skills.length])

  useEffect(() => {
    const svg = d3.select(svgRef.current)
    svg.selectAll("*").remove()

    const { w, h } = size
    const margin = { top: 50, bottom: 50 }
    const usableH = h - margin.top - margin.bottom
    const cx = w / 2
    const amplitude = Math.min(w * 0.28, 220)
    const turns = 2.4
    const n = skills.length

    // Defs: gradients + glow filter
    const defs = svg.append("defs")

    const glow = defs.append("filter").attr("id", "dna-glow").attr("x", "-60%").attr("y", "-60%").attr("width", "220%").attr("height", "220%")
    glow.append("feGaussianBlur").attr("stdDeviation", "4").attr("result", "blur")
    const merge = glow.append("feMerge")
    merge.append("feMergeNode").attr("in", "blur")
    merge.append("feMergeNode").attr("in", "SourceGraphic")

    const strandGrad = defs.append("linearGradient").attr("id", "strand-grad").attr("x1", "0").attr("y1", "0").attr("x2", "0").attr("y2", "1")
    strandGrad.append("stop").attr("offset", "0%").attr("stop-color", "var(--neon-blue)")
    strandGrad.append("stop").attr("offset", "50%").attr("stop-color", "var(--neon-purple)")
    strandGrad.append("stop").attr("offset", "100%").attr("stop-color", "var(--neon-cyan)")

    // Compute positions for each base pair
    type Node = { skill: Skill; y: number; angle: number; xLeft: number; xRight: number; depth: number }
    const nodes: Node[] = skills.map((skill, i) => {
      const t = n === 1 ? 0.5 : i / (n - 1)
      const y = margin.top + t * usableH
      const angle = t * Math.PI * 2 * turns
      const offset = Math.sin(angle) * amplitude
      const depth = Math.cos(angle) // -1 (back) .. 1 (front)
      return { skill, y, angle, xLeft: cx - offset, xRight: cx + offset, depth }
    })

    // Strand path generators (smooth curves through points)
    const lineLeft = d3.line<Node>().x((d) => d.xLeft).y((d) => d.y).curve(d3.curveBasis)
    const lineRight = d3.line<Node>().x((d) => d.xRight).y((d) => d.y).curve(d3.curveBasis)

    const root = svg.append("g")

    // Backbone strands
    const strandLeft = root
      .append("path")
      .datum(nodes)
      .attr("fill", "none")
      .attr("stroke", "url(#strand-grad)")
      .attr("stroke-width", 3)
      .attr("opacity", 0.85)
      .attr("filter", "url(#dna-glow)")
      .attr("d", lineLeft)

    const strandRight = root
      .append("path")
      .datum(nodes)
      .attr("fill", "none")
      .attr("stroke", "url(#strand-grad)")
      .attr("stroke-width", 3)
      .attr("opacity", 0.85)
      .attr("filter", "url(#dna-glow)")
      .attr("d", lineRight)

    // Animate strand draw-in
    ;[strandLeft, strandRight].forEach((p) => {
      const node = p.node() as SVGPathElement | null
      if (!node) return
      const len = node.getTotalLength()
      p.attr("stroke-dasharray", `${len} ${len}`)
        .attr("stroke-dashoffset", len)
        .transition()
        .duration(1400)
        .ease(d3.easeCubicInOut)
        .attr("stroke-dashoffset", 0)
        .on("end", () => p.attr("stroke-dasharray", null))
    })

    // Base-pair rungs
    const pairG = root
      .selectAll("g.pair")
      .data(nodes)
      .enter()
      .append("g")
      .attr("class", "pair")
      .style("cursor", "pointer")

    // Connecting rung
    pairG
      .append("line")
      .attr("x1", (d) => d.xLeft)
      .attr("y1", (d) => d.y)
      .attr("x2", (d) => d.xRight)
      .attr("y2", (d) => d.y)
      .attr("stroke", (d) => CATEGORY_COLORS[d.skill.category])
      .attr("stroke-width", 2)
      .attr("opacity", 0)
      .transition()
      .delay((_, i) => 400 + i * 60)
      .duration(500)
      .attr("opacity", 0.4)

    // Node radius scale by skill level
    const rScale = d3.scaleLinear().domain([0, 100]).range([6, 14])

    const drawNodes = (getX: (d: Node) => number, side: "left" | "right") => {
      const g = pairG.append("g").attr("class", `node-${side}`)
      const circles = g
        .append("circle")
        .attr("cx", (d) => getX(d))
        .attr("cy", (d) => d.y)
        .attr("r", 0)
        .attr("fill", (d) => CATEGORY_COLORS[d.skill.category])
        .attr("filter", "url(#dna-glow)")
        .attr("opacity", (d) => 0.55 + (d.depth + 1) / 4)

      circles
        .transition()
        .delay((_, i) => 500 + i * 60)
        .duration(500)
        .ease(d3.easeBackOut)
        .attr("r", (d) => rScale(d.skill.level) * (side === "right" ? 1 : 0.85))

      // Pulsing animation via repeated transition
      circles.each(function () {
        const c = d3.select(this)
        function pulse() {
          c.transition()
            .duration(1600)
            .attr("opacity", 1)
            .transition()
            .duration(1600)
            .attr("opacity", 0.6)
            .on("end", pulse)
        }
        pulse()
      })

      return g
    }

    drawNodes((d) => d.xRight, "right")
    drawNodes((d) => d.xLeft, "left")

    // Labels on the right node
    pairG
      .append("text")
      .attr("x", (d) => d.xRight + 18)
      .attr("y", (d) => d.y + 4)
      .attr("fill", "var(--foreground)")
      .attr("font-size", "12px")
      .attr("font-weight", 500)
      .attr("opacity", 0)
      .text((d) => `${d.skill.name} · ${d.skill.level}%`)
      .transition()
      .delay((_, i) => 700 + i * 60)
      .duration(500)
      .attr("opacity", 0.9)

    // Hover interactions on whole pair group
    pairG
      .on("mouseenter", function (event, d) {
        d3.select(this).selectAll("circle").transition().duration(150).attr("stroke", "var(--foreground)").attr("stroke-width", 2)
        const rect = containerRef.current?.getBoundingClientRect()
        setHover({ skill: d.skill, x: d.xRight, y: d.y })
      })
      .on("mouseleave", function () {
        d3.select(this).selectAll("circle").transition().duration(150).attr("stroke", "none")
        setHover(null)
      })

    // Gentle continuous rotation illusion: shimmer rungs
  }, [skills, size])

  return (
    <div ref={containerRef} className="relative w-full">
      <svg ref={svgRef} width={size.w} height={size.h} className="mx-auto block" role="img" aria-label="DNA double helix of skills" />

      {hover && (
        <div
          className="pointer-events-none absolute z-20 w-56 -translate-x-1/2 rounded-xl glass-strong p-3 text-sm shadow-2xl"
          style={{
            left: Math.min(Math.max(hover.x, 120), size.w - 120),
            top: hover.y + 18,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="font-semibold">{hover.skill.name}</span>
            <span className="text-xs text-primary">{hover.skill.level}%</span>
          </div>
          <div className="mt-1 text-xs text-muted-foreground">{hover.skill.category}</div>
          {hover.skill.technologies.length > 0 && (
            <div className="mt-2">
              <p className="text-[11px] uppercase tracking-wide text-muted-foreground/70">Technologies</p>
              <p className="text-xs">{hover.skill.technologies.join(", ")}</p>
            </div>
          )}
          {hover.skill.projects.length > 0 && (
            <div className="mt-2">
              <p className="text-[11px] uppercase tracking-wide text-muted-foreground/70">Projects</p>
              <p className="text-xs">{hover.skill.projects.join(", ")}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
