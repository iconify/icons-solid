import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wxdzdlbgb.css';
import '../../css/m/mp7wzum8k.css';
import '../../css/g/gcmb4cchy.css';
import '../../css/f/f-wl0qbaw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wxdzdlbgb"/><path class="mp7wzum8k"/><path class="gcmb4cchy"/><path class="f-wl0qbaw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:quote-down"} {...others} />);
}

export default Component;
