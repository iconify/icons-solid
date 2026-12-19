import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qdvmtvbse.css';
import '../../css/w/woydhab8s.css';
import '../../css/f/fkjxyz0ew.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qdvmtvbse"/><path class="woydhab8s"/><path class="fkjxyz0ew"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-bulk"} {...others} />);
}

export default Component;
