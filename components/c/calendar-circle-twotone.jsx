import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/y/ywtcg8v8a.css';
import '../../css/d/d6llcrbuh.css';
import '../../css/t/t30od-waf.css';
import '../../css/j/jwy7dh8br.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="ey-iqibqg"/><g class="n52mgrb1s"><path class="ywtcg8v8a"/><path class="d6llcrbuh"/><path class="t30od-waf"/><path class="jwy7dh8br"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:calendar-circle-twotone"} {...others} />);
}

export default Component;
