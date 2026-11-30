import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q_amueb4c.css';
import '../../css/x/xla_on4cz.css';
import '../../css/c/cxo3dxbic.css';
import '../../css/s/s_o1vuatk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="q_amueb4c"/><path class="xla_on4cz"/><path class="cxo3dxbic"/><path class="s_o1vuatk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:utensils-crossed"} {...others} />);
}

export default Component;
