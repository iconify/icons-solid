import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c2fmr624q.css';
import '../../css/h/h0zhr4b7v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c2fmr624q"/><circle class="h0zhr4b7v"/><line x1="6.5" x2="11" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:data-labeling"} {...others} />);
}

export default Component;
