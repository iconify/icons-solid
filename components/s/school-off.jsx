import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qdmg18blz.css';
import '../../css/x/xl3lukbrf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qdmg18blz"/><line x1="8" x2="8" y1="12.5" y2="20.75"/><path class="xl3lukbrf"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:school-off"} {...others} />);
}

export default Component;
