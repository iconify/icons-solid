import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/y/ywtcg8v8a.css';
import '../../css/d/d6llcrbuh.css';
import '../../css/u/uew5wl6xy.css';
import '../../css/e/e0e2ttw1p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="ey-iqibqg"/><path class="ywtcg8v8a"/><path class="d6llcrbuh"/><path class="uew5wl6xy"/><path class="e0e2ttw1p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:calendar-circle"} {...others} />);
}

export default Component;
