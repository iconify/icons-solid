import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fy5awrtdb.css';
import '../../css/x/xnu1iwbty.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="fy5awrtdb"/><path class="xnu1iwbty"/><path class="fy5awrtdb"/><path class="xnu1iwbty"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:eject-duotone"} {...others} />);
}

export default Component;
