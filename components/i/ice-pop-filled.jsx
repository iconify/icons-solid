import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l_kkjcuyk.css';
import '../../css/n/nhb36kbgk.css';
import '../../css/f/fbu9arbzq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="l_kkjcuyk"/><path class="nhb36kbgk"/><path class="fbu9arbzq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ice-pop-filled"} {...others} />);
}

export default Component;
