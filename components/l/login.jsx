import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/c/c0uaquxim.css';
import '../../css/t/tvyw67aij.css';
import '../../css/w/wfnff9_mx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="c0uaquxim"/><path class="tvyw67aij"/><path class="wfnff9_mx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:login"} {...others} />);
}

export default Component;
