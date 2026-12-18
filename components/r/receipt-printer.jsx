import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ygej9y0gk.css';
import '../../css/z/zj-699bjo.css';
import '../../css/e/edzhq3bsz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ygej9y0gk"/><path class="zj-699bjo"/><line x1="9.5" x2="14.5" y1="7" y2="7"/><circle class="edzhq3bsz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:receipt-printer"} {...others} />);
}

export default Component;
