import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y-bm-6g9s.css';
import '../../css/c/cr3iw90du.css';
import '../../css/k/ka85uxb8g.css';
import '../../css/s/sokq3-bsg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y-bm-6g9s"/><path class="cr3iw90du"/><path class="ka85uxb8g"/><path class="sokq3-bsg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:directbox-default-2-twotone"} {...others} />);
}

export default Component;
