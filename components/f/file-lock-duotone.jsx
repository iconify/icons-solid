import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/srkoc0b0o.css';
import '../../css/v/vvveltu3d.css';
import '../../css/k/kpg7o_brl.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/z/z94e_fcly.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="srkoc0b0o"/><path class="vvveltu3d"/><path class="kpg7o_brl"/><path class="boz1ay-3b"/><path class="z94e_fcly"/><path class="vvveltu3d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-lock-duotone"} {...others} />);
}

export default Component;
