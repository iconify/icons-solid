import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g372e-bto.css';
import '../../css/p/pbzxplb4x.css';
import '../../css/s/s8o8h54_s.css';
import '../../css/h/h-chwxllo.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="g372e-bto"/><path class="pbzxplb4x"/><path class="s8o8h54_s"/><path class="h-chwxllo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:gamepad"} {...others} />);
}

export default Component;
