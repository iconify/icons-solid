import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1lsf0bnc.css';
import '../../css/h/hvei0tbij.css';
import '../../css/c/ca41k3b-d.css';
import '../../css/s/sw2ss7brp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n1lsf0bnc"><path class="hvei0tbij"/><path class="ca41k3b-d wm-a"/><path class="sw2ss7brp wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:monitor-check-solid"} {...others} />);
}

export default Component;
