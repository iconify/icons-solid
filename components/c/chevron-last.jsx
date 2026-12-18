import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kb5qy3j7k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="17" x2="17" y1="6" y2="18"/><path class="kb5qy3j7k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chevron-last"} {...others} />);
}

export default Component;
