import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lejc5nbfx.css';
import '../../css/j/jucxtr5eb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lejc5nbfx"/><line x1="8.5" x2="8.5" y1="3" y2="21"/><path class="jucxtr5eb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:utensils"} {...others} />);
}

export default Component;
