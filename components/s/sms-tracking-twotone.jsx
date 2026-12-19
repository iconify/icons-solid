import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/x/xtpdisa3c.css';
import '../../css/n/n148k8bqn.css';
import '../../css/j/jnpepvbha.css';
import '../../css/q/q0kawac9q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="xtpdisa3c"/><path class="n148k8bqn"/><path class="jnpepvbha"/><path class="q0kawac9q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sms-tracking-twotone"} {...others} />);
}

export default Component;
