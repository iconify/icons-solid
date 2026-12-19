import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/ng0pzovye.css';
import '../../css/y/yiqowwbtk.css';
import '../../css/f/f8pd37bfv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ng0pzovye"/><path class="yiqowwbtk"/><path class="f8pd37bfv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:element-2-broken"} {...others} />);
}

export default Component;
