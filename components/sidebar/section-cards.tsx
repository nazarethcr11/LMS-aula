"use client"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  TrendingUpIcon,
  TrendingDownIcon,
} from "lucide-react"

import { DashboardStats } from "@/utils/constants/dashboard/admin.types"

export function SectionCards({ data }: { data: DashboardStats[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=card]:bg-card">
      {data.map((stat) => {
        const isPositive = stat.trend.startsWith("+")

        return (
          <Card
            key={stat.title}
            className="@container/card"
          >
            <CardHeader>
              <CardDescription>
                {stat.title}
              </CardDescription>

              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                {stat.value}
              </CardTitle>

              <CardAction>
                <Badge variant="outline">
                  {isPositive ? (
                    <TrendingUpIcon />
                  ) : (
                    <TrendingDownIcon />
                  )}

                  {stat.trend}
                </Badge>
              </CardAction>
            </CardHeader>

            <CardFooter className="flex-col items-start gap-1.5 text-sm">
              <div className="line-clamp-1 flex gap-2 font-medium">
                {stat.description}

                {isPositive ? (
                  <TrendingUpIcon className="size-4" />
                ) : (
                  <TrendingDownIcon className="size-4" />
                )}
              </div>

              <div className="text-muted-foreground">
                Datos del periodo actual
              </div>
            </CardFooter>
          </Card>
        )
      })}
    </div>
  )
}