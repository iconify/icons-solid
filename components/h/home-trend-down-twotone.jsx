import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m-c6nlbiz.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/m/m51fszrgw.css';
import '../../css/l/l4manjb2w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m-c6nlbiz"/><g class="n52mgrb1s"><path class="m51fszrgw"/><path class="l4manjb2w"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:home-trend-down-twotone"} {...others} />);
}

export default Component;
