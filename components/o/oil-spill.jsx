import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pplk_2bzn.css';
import '../../css/x/xzkp5oi-l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pplk_2bzn"/><path class="xzkp5oi-l"/><line x1="8" x2="11" y1="18.75" y2="18.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:oil-spill"} {...others} />);
}

export default Component;
