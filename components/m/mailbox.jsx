import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h4yaf1j1q.css';
import '../../css/c/cgqc7dbpe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h4yaf1j1q"/><path class="cgqc7dbpe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mailbox"} {...others} />);
}

export default Component;
