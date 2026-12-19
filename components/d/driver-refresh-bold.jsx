import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/ztij1obeq.css';
import '../../css/k/k9j5zbbmq.css';
import '../../css/d/d9l787bzb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ztij1obeq"/><path class="k9j5zbbmq"/><path class="d9l787bzb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:driver-refresh-bold"} {...others} />);
}

export default Component;
