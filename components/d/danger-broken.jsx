import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/deskhybps.css';
import '../../css/j/j88cwfr8c.css';
import '../../css/r/r7yeg6bug.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="deskhybps"/><path class="j88cwfr8c"/><path class="r7yeg6bug"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:danger-broken"} {...others} />);
}

export default Component;
