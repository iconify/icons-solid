import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kqusutbhr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="4.5" x2="19.5" y1="4.5" y2="4.5"/><line x1="6.5" x2="3.5" y1="4.5" y2="20.5"/><line x1="17.5" x2="20.5" y1="4.5" y2="20.5"/><path class="kqusutbhr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:playground"} {...others} />);
}

export default Component;
