import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/swfa6byma.css';
import '../../css/u/uhs9cob_v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="swfa6byma"/><rect class="uhs9cob_v"/><line x1="17.5" x2="17.5" y1="8.5" y2="13"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:handsaw"} {...others} />);
}

export default Component;
