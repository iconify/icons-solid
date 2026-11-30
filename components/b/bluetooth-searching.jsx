import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wz2_wbbgo.css';
import '../../css/b/bg2tygroc.css';
import '../../css/y/y6e3kecwn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wz2_wbbgo"/><path class="bg2tygroc"/><path class="y6e3kecwn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bluetooth-searching"} {...others} />);
}

export default Component;
