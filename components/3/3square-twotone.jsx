import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d675g0bxe.css';
import '../../css/i/i7h1_i5gy.css';
import '../../css/x/xkqulkbud.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="d675g0bxe"/><path class="i7h1_i5gy"/><path class="xkqulkbud"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:3square-twotone"} {...others} />);
}

export default Component;
