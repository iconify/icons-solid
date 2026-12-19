import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m-c6nlbiz.css';
import '../../css/m/m51fszrgw.css';
import '../../css/l/l4manjb2w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m-c6nlbiz"/><path class="m51fszrgw"/><path class="l4manjb2w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:home-trend-down"} {...others} />);
}

export default Component;
