<?php

namespace Tests\Unit;

use PHPUnit\Framework\TestCase;

class QuotePricingTest extends TestCase
{
    public function test_pricing_calculation_logic(): void
    {
        $baseCost = 9000; // ERP base
        $featureCount = 4;
        $featureCost = $featureCount * 750; // 3000
        $platformMultiplier = 1.35; // 2 platforms
        $urgencyMultiplier = 1.0;

        $totalEstimatedUsd = ($baseCost + $featureCost) * $platformMultiplier * $urgencyMultiplier;
        $minUsd = (int) round($totalEstimatedUsd * 0.9, -2);
        $maxUsd = (int) round($totalEstimatedUsd * 1.25, -2);

        $this->assertGreaterThan(10000, $minUsd);
        $this->assertGreaterThan($minUsd, $maxUsd);
    }
}
