import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/i/i_08z5brl.css';
import '../../css/g/gf8znqx8k.css';
import '../../css/s/srjde3olc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="i_08z5brl"/><path class="gf8znqx8k"/><path class="srjde3olc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:zodiac-capricorn-duotone"} {...others} />);
}

export default Component;
