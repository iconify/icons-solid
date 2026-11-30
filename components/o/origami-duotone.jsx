import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qj7hwnbpr.css';
import '../../css/u/u6mxl_n-n.css';
import '../../css/p/p0uc235xz.css';
import '../../css/h/hokitthxg.css';
import '../../css/u/uvr7w96sn.css';
import '../../css/s/saycj3wxh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qj7hwnbpr"/><path class="u6mxl_n-n"/><path class="p0uc235xz"/><path class="hokitthxg"/><path class="uvr7w96sn"/><path class="saycj3wxh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:origami-duotone"} {...others} />);
}

export default Component;
