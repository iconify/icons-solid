import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nw2lui83y.css';
import '../../css/u/ucypqc7cg.css';
import '../../css/z/zqfimdxwz.css';
import '../../css/f/f6-4_1-jm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nw2lui83y"/><path class="ucypqc7cg"/><path class="zqfimdxwz"/><path class="f6-4_1-jm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:logout-2-broken"} {...others} />);
}

export default Component;
