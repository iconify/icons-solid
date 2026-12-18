import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cri3a8bjx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cri3a8bjx"/><line x1="4.5" x2="19.5" y1="8.5" y2="8.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:inductor"} {...others} />);
}

export default Component;
