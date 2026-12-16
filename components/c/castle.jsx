import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/l/l4itingdf.css';
import '../../css/b/bfjkxpb_r.css';
import '../../css/j/j14ujfbcu.css';
import '../../css/v/vv62qxbmh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="l4itingdf wm-k"/><path class="bfjkxpb_r wm-a"/><path class="j14ujfbcu wm-k"/><path class="vv62qxbmh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:castle"} {...others} />);
}

export default Component;
