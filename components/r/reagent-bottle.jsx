import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gikd_zb_s.css';
import '../../css/q/q-4yfkbqb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gikd_zb_s"/><line x1="9" x2="15" y1="6" y2="6"/><rect class="q-4yfkbqb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:reagent-bottle"} {...others} />);
}

export default Component;
