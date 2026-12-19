import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jwzux1bur.css';
import '../../css/j/jbeqiyznr.css';
import '../../css/y/yoj9ifb6z.css';
import '../../css/f/fsic99bws.css';
import '../../css/l/lraw5_e-b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jwzux1bur"/><path class="jbeqiyznr"/><path class="yoj9ifb6z"/><path class="fsic99bws"/><path class="lraw5_e-b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gas-station-broken"} {...others} />);
}

export default Component;
