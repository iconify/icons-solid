import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/v/v99dp3bqv.css';
import '../../css/z/zdpc9_yoa.css';
import '../../css/r/rec942bmv.css';
import '../../css/r/r53td_awd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="v99dp3bqv"/><path class="zdpc9_yoa"/><path class="rec942bmv"/><path class="r53td_awd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-swap-horizontal"} {...others} />);
}

export default Component;
