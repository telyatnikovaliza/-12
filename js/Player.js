export class Player {
  constructor(x, y) {
    this.x = x
    this.y = y
    this.width = 32
    this.height = 40
    this.velocityX = 0
    this.velocityY = 0
    this.speed = 1 // Reduced speed from 3 to 1 for slower, more controlled movement
    this.jumpPower = 10 // Restoring original jump power from 7 to 10
    this.isOnGround = false
    this.lives = 3
    this.invulnerable = false
    this.invulnerabilityTime = 0
    this.isJumping = false
    this.jumpHoldTime = 0
    this.maxJumpHoldTime = 15 // Maximum frames to hold jump for variable height
  }

  update(keys) {
    // Horizontal movement
    this.velocityX = 0
    if (keys.left) {
      this.velocityX = -this.speed
    }
    if (keys.right) {
      this.velocityX = this.speed
    }

    if (keys.up && this.isOnGround && !this.isJumping) {
      this.velocityY = -this.jumpPower
      this.isOnGround = false
      this.isJumping = true
      this.jumpHoldTime = 0
    }

    if (keys.up && this.isJumping && this.jumpHoldTime < this.maxJumpHoldTime && this.velocityY < 0) {
      this.velocityY -= 0.3 // Additional upward force while holding
      this.jumpHoldTime++
    }

    if (!keys.up && this.isJumping) {
      this.isJumping = false
      // Cut upward velocity if released early for shorter jump
      if (this.velocityY < 0) {
        this.velocityY *= 0.5
      }
    }

    if (this.isOnGround) {
      this.isJumping = false
      this.jumpHoldTime = 0
    }

    // Apply velocity is now done in Game.js after collision checks

    // Update invulnerability
    if (this.invulnerable) {
      this.invulnerabilityTime--
      if (this.invulnerabilityTime <= 0) {
        this.invulnerable = false
      }
    }
  }

  takeDamage() {
    if (!this.invulnerable) {
      this.lives--
      this.invulnerable = true
      this.invulnerabilityTime = 60 // 1 second at 60 FPS
    }
  }

  draw(ctx) {
    if (this.invulnerable && Math.floor(this.invulnerabilityTime / 10) % 2 === 0) {
      return // Flashing effect
    }

    // Body
    ctx.fillStyle = "#667eea"
    ctx.fillRect(this.x, this.y + 10, this.width, this.height - 10)

    // Head
    ctx.fillStyle = "#764ba2"
    ctx.beginPath()
    ctx.arc(this.x + this.width / 2, this.y + 10, 10, 0, Math.PI * 2)
    ctx.fill()

    // Eyes
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(this.x + 10, this.y + 7, 4, 4)
    ctx.fillRect(this.x + 18, this.y + 7, 4, 4)
  }
}
