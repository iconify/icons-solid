import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/w/w3018h5zb.css';
import '../../css/i/ixme70but.css';
import '../../css/w/w9_0kzbsl.css';
import '../../css/l/ltwqaqbts.css';
import '../../css/i/ivpzbpyio.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="w3018h5zb wm-shadow"/><path class="ixme70but wm-shadow"/><path class="w9_0kzbsl"/><path class="ltwqaqbts"/><path class="ivpzbpyio"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:sim-card"} {...others} />);
}

export default Component;
