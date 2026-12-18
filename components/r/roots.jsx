import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/de9n6fb2x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3" x2="21" y1="5.5" y2="5.5"/><line x1="12" x2="12" y1="5.5" y2="20.75"/><path class="de9n6fb2x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:roots"} {...others} />);
}

export default Component;
