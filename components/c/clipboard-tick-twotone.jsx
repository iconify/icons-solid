import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r4x9s9ziu.css';
import '../../css/l/l8-zwrtvm.css';
import '../../css/w/w_gzu9bub.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r4x9s9ziu"/><path class="l8-zwrtvm"/><path class="w_gzu9bub"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:clipboard-tick-twotone"} {...others} />);
}

export default Component;
