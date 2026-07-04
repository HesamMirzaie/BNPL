import { batch } from "../../../lib/batch"
import { InputDefault } from "./default"
import { PasswordInput } from "./password"

const components = {
  Default: InputDefault,
  Password: PasswordInput,
}

const Input = batch(components)

export { Input }
