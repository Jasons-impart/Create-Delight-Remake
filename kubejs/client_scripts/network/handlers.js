NetworkEvents.dataReceived("kubejs_player_playsound", e => {
    e.player.playSound(e.data.get("soundEvent").getAsString())
})

NetworkEvents.dataReceived("spawn_create_particle", e => {
    const { fluid, x, y, z, vx, vy, vz, count, speed } = e.data
    let particle = global.CDClientJavaClasses.$FluidFX.getFluidParticle(Fluid.of(fluid).fluidStack)
    e.player.level.spawnParticles(particle, true, x, y, z, vx, vy, vz, count, speed)
})
