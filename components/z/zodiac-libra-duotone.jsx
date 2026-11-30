import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kebknrbul.css';
import '../../css/b/b0jk_7blu.css';
import '../../css/p/pokmadbzq.css';
import '../../css/j/jkuojibnm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="kebknrbul"/><path class="b0jk_7blu"/><path class="pokmadbzq"/><path class="jkuojibnm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:zodiac-libra-duotone"} {...others} />);
}

export default Component;
