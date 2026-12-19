import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/viab__bvh.css';
import '../../css/p/pwk5fre5q.css';
import '../../css/q/q2rxmacnc.css';
import '../../css/z/z_-gpv0fe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="viab__bvh"/><path class="pwk5fre5q"/><path class="q2rxmacnc"/><path class="z_-gpv0fe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bag-tick-2-twotone"} {...others} />);
}

export default Component;
