variable "region" {
  type    = string
  default = "eu-west-3"
}
variable "project" {
  type    = string
  default = "ucp"
}
variable "env" {
  type    = string
  default = "prod"
}
variable "vpc_cidr" {
  type    = string
  default = "10.20.0.0/16"
}
variable "image_tag" {
  description = "Tag d'image ECR déployé (SHA du commit)"
  type        = string
  default     = "latest"
}
variable "desired_count" {
  type    = number
  default = 2
}
variable "alert_email" {
  type = string
}
variable "single_nat_gateway" {
  description = "true = 1 NAT (économique), false = 1 NAT par AZ (haute dispo)"
  type        = bool
  default     = true
}
