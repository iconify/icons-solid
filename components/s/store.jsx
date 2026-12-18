import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mfh2g5b2p.css';
import '../../css/f/f5-wzybro.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mfh2g5b2p"/><path class="f5-wzybro"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:store"} {...others} />);
}

export default Component;
