import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q9ehcrb4a.css';
import '../../css/l/l8-zwrtvm.css';
import '../../css/w/w_gzu9bub.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q9ehcrb4a"/><path class="l8-zwrtvm"/><path class="w_gzu9bub"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:clipboard-tick"} {...others} />);
}

export default Component;
