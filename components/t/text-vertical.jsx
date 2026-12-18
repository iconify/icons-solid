import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/onj3pfmqf.css';
import '../../css/u/uwcbui_hk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="onj3pfmqf"/><line x1="17" x2="17" y1="4" y2="19.5"/><path class="uwcbui_hk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:text-vertical"} {...others} />);
}

export default Component;
