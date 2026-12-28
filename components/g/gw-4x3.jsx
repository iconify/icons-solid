import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dyvvk6u1k.css';
import '../../css/m/m1g5lgbdl.css';
import '../../css/w/wcvjjkbdh.css';
import '../../css/l/lpwqa5bri.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="dyvvk6u1k"/><path class="m1g5lgbdl"/><path class="wcvjjkbdh"/><path class="lpwqa5bri"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:gw-4x3"} {...others} />);
}

export default Component;
