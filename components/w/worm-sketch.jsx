import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/ohm_4s54t.css';
import '../../css/s/shw8wm0mq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="ohm_4s54t"/><path class="shw8wm0mq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:worm-sketch"} {...others} />);
}

export default Component;
