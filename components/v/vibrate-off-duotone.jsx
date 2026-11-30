import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/u/uutsf0bqv.css';
import '../../css/l/l06pu2pxr.css';
import '../../css/r/rawpi4e_e.css';
import '../../css/p/pgedf-b3b.css';
import '../../css/h/h5aasnoaq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="uutsf0bqv"/><path class="l06pu2pxr"/><path class="rawpi4e_e"/><path class="pgedf-b3b"/><path class="h5aasnoaq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:vibrate-off-duotone"} {...others} />);
}

export default Component;
