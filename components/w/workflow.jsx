import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cr3-j_vgf.css';
import '../../css/c/ce22cyb5j.css';
import '../../css/z/zxgvtyada.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="cr3-j_vgf"/><path class="ce22cyb5j"/><path class="zxgvtyada"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:workflow"} {...others} />);
}

export default Component;
