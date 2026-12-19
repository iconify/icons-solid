import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/e/e00t0eb-g.css';
import '../../css/y/yb3oj1r1e.css';
import '../../css/c/csdvbdcru.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><g class="n52mgrb1s"><path class="e00t0eb-g"/><path class="yb3oj1r1e"/></g><path class="csdvbdcru"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:logout-twotone"} {...others} />);
}

export default Component;
