import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/ohe74w7ad.css';
import '../../css/d/d8gmdubsu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ohe74w7ad"/><line x1="11" x2="11" y1="17.5" y2="3.5"/><path class="d8gmdubsu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ai-music"} {...others} />);
}

export default Component;
