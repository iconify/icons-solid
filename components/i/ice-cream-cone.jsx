import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ab4-5elic.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ab4-5elic"/><line x1="9.5" x2="14.63" y1="11" y2="16"/><line x1="14.5" x2="9.38" y1="11" y2="16"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ice-cream-cone"} {...others} />);
}

export default Component;
