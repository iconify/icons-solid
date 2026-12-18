import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n-5xw6n1b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3.5" x2="4.5" y1="12" y2="12"/><line x1="9" x2="10.5" y1="12" y2="12"/><line x1="15" x2="20" y1="12" y2="12"/><path class="n-5xw6n1b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-dashed-right"} {...others} />);
}

export default Component;
