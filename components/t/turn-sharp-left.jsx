import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i1du7dd2p.css';
import '../../css/d/d9x9go6ms.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i1du7dd2p"/><path class="d9x9go6ms"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:turn-sharp-left"} {...others} />);
}

export default Component;
