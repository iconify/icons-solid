import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/iuzwh_5zx.css';
import '../../css/x/x5deybwmi.css';
import '../../css/x/xpuflsbrh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="iuzwh_5zx"/><path class="x5deybwmi"/><path class="xpuflsbrh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:text-cursor"} {...others} />);
}

export default Component;
