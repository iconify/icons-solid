import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jan_8jbcz.css';
import '../../css/t/tokz8-b0o.css';
import '../../css/b/bpaln85ay.css';
import '../../css/a/a1jopobsc.css';
import '../../css/z/zjobc_3ig.css';
import '../../css/v/vtgcb8y9i.css';
import '../../css/o/ocu2cobvh.css';
import '../../css/q/qybiu8blu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="jan_8jbcz"/><path class="tokz8-b0o"/><path class="bpaln85ay"/><path class="a1jopobsc"/><path class="zjobc_3ig"/><path class="vtgcb8y9i"/><path class="ocu2cobvh"/><path class="qybiu8blu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:gpu-filled"} {...others} />);
}

export default Component;
