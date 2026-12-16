import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vq4ojzvjf.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dvk7s2yma.css';
import '../../css/s/svgi-wbea.css';
import '../../css/n/no2p_qdyf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary vq4ojzvjf"/><g class="dt0cm9dhy primary"><path class="dvk7s2yma"/><path class="svgi-wbea"/><path class="no2p_qdyf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:print-portrait-short-duo"} {...others} />);
}

export default Component;
