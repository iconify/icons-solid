import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qjaq69b-n.css';
import '../../css/o/oosk63j6m.css';
import '../../css/r/rsz0qg1fl.css';
import '../../css/k/k52xhpb8g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qjaq69b-n"/><path class="oosk63j6m"/><path class="rsz0qg1fl"/><path class="k52xhpb8g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:home-duotone"} {...others} />);
}

export default Component;
