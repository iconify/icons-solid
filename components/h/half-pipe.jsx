import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x57pe4b5w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x57pe4b5w"/><line x1="5" x2="5" y1="13.5" y2="19.5"/><line x1="19" x2="19" y1="13.5" y2="19.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:half-pipe"} {...others} />);
}

export default Component;
