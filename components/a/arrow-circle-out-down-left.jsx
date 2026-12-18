import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xh4j--9ok.css';
import '../../css/x/xp9xq-35k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xh4j--9ok"/><line x1="13.5" x2="4" y1="10.5" y2="20"/><path class="xp9xq-35k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-circle-out-down-left"} {...others} />);
}

export default Component;
