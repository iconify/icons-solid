import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/piuju_m8o.css';
import '../../css/d/danfipb2t.css';
import '../../css/s/s6_doov1j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="piuju_m8o"/><path class="danfipb2t"/><path class="s6_doov1j"/><path class="piuju_m8o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:timer-duotone"} {...others} />);
}

export default Component;
