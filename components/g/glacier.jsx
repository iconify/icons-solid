import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rlaxwhb8g.css';
import '../../css/i/i6913nb_s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rlaxwhb8g"/><path class="i6913nb_s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:glacier"} {...others} />);
}

export default Component;
