import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uy27uhg2l.css';
import '../../css/z/zt_2n1bgt.css';
import '../../css/w/wlbhb2b0q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uy27uhg2l"/><path class="zt_2n1bgt"/><line x1="11.25" x2="5" y1="10.5" y2="5"/><path class="wlbhb2b0q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:oil-can"} {...others} />);
}

export default Component;
