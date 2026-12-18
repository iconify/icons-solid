import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w-p0prlib.css';
import '../../css/q/q60rll86p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w-p0prlib"/><line x1="10.25" x2="13.75" y1="6.5" y2="6.5"/><path class="q60rll86p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wine-bottle"} {...others} />);
}

export default Component;
