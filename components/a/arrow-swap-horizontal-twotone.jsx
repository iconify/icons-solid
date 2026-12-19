import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/t/tclgv8jzb.css';
import '../../css/z/zdpc9_yoa.css';
import '../../css/r/rec942bmv.css';
import '../../css/r/r53td_awd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><g class="n52mgrb1s"><path class="tclgv8jzb"/><path class="zdpc9_yoa"/></g><path class="rec942bmv"/><path class="r53td_awd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-swap-horizontal-twotone"} {...others} />);
}

export default Component;
