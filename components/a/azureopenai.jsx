import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/ri-tlsbkm.css';
import '../../css/j/jkq1btb-j.css';
import '../../css/u/up3j0-vhj.css';

const viewBox = {"width":128,"height":128};
const content = `<defs><radialGradient id="SVGnBiwzZVR" cx="-67.981" cy="793.199" r=".45" gradientTransform="rotate(225 -33786.013 98839.53)scale(-178.42489 242.83733)" gradientUnits="userSpaceOnUse"><stop offset="0" class="ri-tlsbkm"/><stop offset="1" class="jkq1btb-j"/></radialGradient></defs><path fill="url(#SVGnBiwzZVR)" class="up3j0-vhj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:azureopenai"} {...others} />);
}

export default Component;
