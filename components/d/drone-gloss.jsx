import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1lsf0bnc.css';
import '../../css/u/uz38gdbrq.css';
import '../../css/f/fa9d77bri.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n1lsf0bnc"><path class="uz38gdbrq wm-k"/><path class="fa9d77bri wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:drone-gloss"} {...others} />);
}

export default Component;
