import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qslj6rb0h.css';
import '../../css/p/plfgmxc3u.css';
import '../../css/q/qz69nkhrv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qslj6rb0h"/><path class="plfgmxc3u"/><line x1="12" x2="12" y1="2.75" y2="6"/><path class="qz69nkhrv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:circus-tent"} {...others} />);
}

export default Component;
