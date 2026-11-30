import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mhtjvtbxf.css';
import '../../css/b/bu8rz56zt.css';
import '../../css/x/xvviktb0w.css';
import '../../css/s/schqfubbf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="mhtjvtbxf"/><path class="bu8rz56zt"/><path class="xvviktb0w"/><path class="schqfubbf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:key-filled"} {...others} />);
}

export default Component;
