import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r_rkxyb0i.css';
import '../../css/o/obu2n0b9q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r_rkxyb0i"/><line x1="12" x2="12" y1="13" y2="9.5"/><path class="obu2n0b9q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:investment"} {...others} />);
}

export default Component;
