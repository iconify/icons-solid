import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b3e9dlmbx.css';
import '../../css/m/mf08f0ioe.css';
import '../../css/m/m90fbdcul.css';
import '../../css/n/nw8sqkbnd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="b3e9dlmbx"/><path class="mf08f0ioe"/><path class="m90fbdcul"/><path class="nw8sqkbnd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:zodiac-aries-duotone"} {...others} />);
}

export default Component;
