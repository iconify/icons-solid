import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g3ux0eefa.css';
import '../../css/s/sce3hjb8u.css';
import '../../css/a/a3ze37fox.css';
import '../../css/s/s3rf7pb2p.css';
import '../../css/n/n_h7wjo6c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="g3ux0eefa"/><path class="sce3hjb8u wm-s"/><path class="a3ze37fox wm-s"/><path class="s3rf7pb2p"/><path class="n_h7wjo6c wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:door-lock-duo"} {...others} />);
}

export default Component;
