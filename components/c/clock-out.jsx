import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/ql1spvjlx.css';
import '../../css/i/iodf7b1vu.css';
import '../../css/l/lm0a997kn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ql1spvjlx"/><path class="iodf7b1vu"/><line x1="15" x2="21.25" y1="12" y2="12"/><path class="lm0a997kn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:clock-out"} {...others} />);
}

export default Component;
