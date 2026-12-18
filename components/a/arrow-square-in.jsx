import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x47k-bw1r.css';
import '../../css/g/gjijek4_k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x47k-bw1r"/><line x1="4" x2="12.5" y1="4" y2="12.5"/><path class="gjijek4_k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-square-in"} {...others} />);
}

export default Component;
