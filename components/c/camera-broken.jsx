import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pfvhjjntp.css';
import '../../css/d/d2l9grwsm.css';
import '../../css/m/madytibec.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pfvhjjntp"/><path class="d2l9grwsm"/><path class="madytibec"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:camera-broken"} {...others} />);
}

export default Component;
