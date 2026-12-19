import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f38mjgjfs.css';
import '../../css/y/yihfpg70c.css';
import '../../css/n/nw2lui83y.css';
import '../../css/u/ucypqc7cg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f38mjgjfs"/><path class="yihfpg70c"/><path class="nw2lui83y"/><path class="ucypqc7cg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:login-2-broken"} {...others} />);
}

export default Component;
