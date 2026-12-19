import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/y/yvf-u_3gi.css';
import '../../css/h/hf9qw3bvj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="yvf-u_3gi"/><path class="hf9qw3bvj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:messages-3-twotone"} {...others} />);
}

export default Component;
