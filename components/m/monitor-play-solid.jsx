import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1lsf0bnc.css';
import '../../css/q/q6l6k_bys.css';
import '../../css/c/ca41k3b-d.css';
import '../../css/y/y988xnbde.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n1lsf0bnc"><path class="q6l6k_bys"/><path class="ca41k3b-d wm-a"/><path class="wm-s y988xnbde"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:monitor-play-solid"} {...others} />);
}

export default Component;
