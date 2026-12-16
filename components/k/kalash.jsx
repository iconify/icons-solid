import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kukdoql6y.css';
import '../../css/k/kc7445ega.css';
import '../../css/z/z1wpcqbsr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="kukdoql6y wm-k"/><path class="kc7445ega"/><path class="wm-a z1wpcqbsr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:kalash"} {...others} />);
}

export default Component;
