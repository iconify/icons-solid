import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hglzv1puh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3" x2="21" y1="5" y2="5"/><line x1="3" x2="21" y1="19" y2="19"/><line x1="4.5" x2="19.5" y1="12" y2="12"/><path class="hglzv1puh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bandwidth"} {...others} />);
}

export default Component;
