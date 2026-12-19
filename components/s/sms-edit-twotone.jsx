import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/rtddo-bxc.css';
import '../../css/n/n148k8bqn.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/w/wzmre3tqm.css';
import '../../css/l/l1wuspkcb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="rtddo-bxc"/><path class="n148k8bqn"/><g class="n52mgrb1s"><path class="wzmre3tqm"/><path class="l1wuspkcb"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sms-edit-twotone"} {...others} />);
}

export default Component;
