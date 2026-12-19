import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/a/a_3o88bxn.css';
import '../../css/n/n148k8bqn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="a_3o88bxn"/><path class="n148k8bqn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sms-twotone"} {...others} />);
}

export default Component;
