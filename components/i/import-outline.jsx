import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hsq7oxxzs.css';
import '../../css/t/trdsknprt.css';
import '../../css/c/c5ahy97cz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="hsq7oxxzs"/><path class="trdsknprt"/><path class="c5ahy97cz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:import-outline"} {...others} />);
}

export default Component;
