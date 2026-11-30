import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m3lqcmbkg.css';
import '../../css/l/lr02_ebwb.css';
import '../../css/z/zkgvk4bog.css';
import '../../css/u/uh6edkvmm.css';
import '../../css/p/pcm_oppbo.css';
import '../../css/g/glfpqop5h.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/n/nrm8ujpfo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="m3lqcmbkg"/><path class="lr02_ebwb"/><path class="zkgvk4bog"/><path class="uh6edkvmm"/><path class="pcm_oppbo"/><path class="glfpqop5h"/><path class="sxs-rfblv"/><path class="nrm8ujpfo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:locate-off-duotone"} {...others} />);
}

export default Component;
