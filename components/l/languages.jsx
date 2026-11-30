import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d3pa06bga.css';
import '../../css/f/f-q3w0bet.css';
import '../../css/g/ghf2zyulc.css';
import '../../css/z/zdh1-bvhv.css';
import '../../css/i/i2r8vjb1n.css';
import '../../css/l/l5k7mfbhy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="d3pa06bga"/><path class="f-q3w0bet"/><path class="ghf2zyulc"/><path class="zdh1-bvhv"/><path class="i2r8vjb1n"/><path class="l5k7mfbhy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:languages"} {...others} />);
}

export default Component;
