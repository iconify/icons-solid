import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m2q5b8bds.css';
import '../../css/r/ry34b0v8g.css';
import '../../css/k/k_0ky-x3h.css';
import '../../css/p/pmt5232hc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m2q5b8bds"/><path class="ry34b0v8g"/><path class="k_0ky-x3h"/><path class="pmt5232hc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-twotone"} {...others} />);
}

export default Component;
