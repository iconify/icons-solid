import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d1oevjsyv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="d1oevjsyv"/><line x1="8.5" x2="15.5" y1="20" y2="20"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:caps-lock"} {...others} />);
}

export default Component;
