import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z5_pulbqu.css';
import '../../css/w/wneoubc6n.css';
import '../../css/j/j8_7_znbm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="z5_pulbqu"/><path class="wneoubc6n"/><path class="j8_7_znbm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:tv-play"} {...others} />);
}

export default Component;
