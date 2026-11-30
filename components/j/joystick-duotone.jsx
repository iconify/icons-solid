import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/i_l57ubkn.css';
import '../../css/u/upb5-yb6k.css';
import '../../css/f/fo9gk428h.css';
import '../../css/p/pknklcb3b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="i_l57ubkn"/><path class="upb5-yb6k"/><path class="i_l57ubkn"/><path class="fo9gk428h"/><path class="pknklcb3b"/><path class="upb5-yb6k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:joystick-duotone"} {...others} />);
}

export default Component;
