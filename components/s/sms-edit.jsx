import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/rtddo-bxc.css';
import '../../css/h/heq0q4a3l.css';
import '../../css/w/wzmre3tqm.css';
import '../../css/l/l1wuspkcb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="rtddo-bxc"/><path class="heq0q4a3l"/><path class="wzmre3tqm"/><path class="l1wuspkcb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sms-edit"} {...others} />);
}

export default Component;
