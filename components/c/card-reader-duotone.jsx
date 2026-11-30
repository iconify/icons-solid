import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kste-rbxx.css';
import '../../css/b/bb8o8s4ta.css';
import '../../css/a/amylg02cv.css';
import '../../css/p/pkjrkhgdy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="kste-rbxx"/><path class="bb8o8s4ta"/><path class="kste-rbxx"/><path class="amylg02cv"/><path class="pkjrkhgdy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:card-reader-duotone"} {...others} />);
}

export default Component;
