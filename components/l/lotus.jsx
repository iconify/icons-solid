import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/i/i86pdjbda.css';
import '../../css/y/y63641-0b.css';
import '../../css/t/t7dl5d02m.css';
import '../../css/x/xc0d1y12v.css';
import '../../css/k/k4qqhxgzb.css';
import '../../css/i/i49wp7b0m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="i86pdjbda"/><path class="wm-shine y63641-0b"/><path class="t7dl5d02m wm-k"/><path class="wm-a xc0d1y12v"/><path class="k4qqhxgzb wm-s"/><path class="i49wp7b0m wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:lotus"} {...others} />);
}

export default Component;
