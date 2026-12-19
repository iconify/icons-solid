import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/c/c3wn40b4x.css';
import '../../css/p/pceemv94y.css';
import '../../css/d/dxv0jpblc.css';
import '../../css/d/dc5vknbtb.css';
import '../../css/h/hx0ixkvnt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><g class="n52mgrb1s"><path class="c3wn40b4x"/><path class="pceemv94y"/><path class="dxv0jpblc"/></g><path class="dc5vknbtb"/><path class="hx0ixkvnt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-money-twotone"} {...others} />);
}

export default Component;
