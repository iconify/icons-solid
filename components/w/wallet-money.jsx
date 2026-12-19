import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fw4cm6bej.css';
import '../../css/k/k4bvdn06c.css';
import '../../css/d/dxv0jpblc.css';
import '../../css/d/dc5vknbtb.css';
import '../../css/h/hx0ixkvnt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fw4cm6bej"/><path class="k4bvdn06c"/><path class="dxv0jpblc"/><path class="dc5vknbtb"/><path class="hx0ixkvnt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-money"} {...others} />);
}

export default Component;
