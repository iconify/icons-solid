import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/brfn0yoqc.css';
import '../../css/c/cr3-j_vgf.css';
import '../../css/c/cpu0s2uea.css';
import '../../css/z/zxgvtyada.css';
import '../../css/c/ce22cyb5j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="brfn0yoqc"/><path class="cr3-j_vgf"/><path class="cpu0s2uea"/><path class="zxgvtyada"/><path class="ce22cyb5j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:workflow-filled"} {...others} />);
}

export default Component;
