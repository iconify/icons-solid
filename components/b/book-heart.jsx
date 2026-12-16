import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/c/cl5xc3tem.css';
import '../../css/r/r0-t1lmjx.css';
import '../../css/f/f15ji_bfs.css';
import '../../css/w/wbggg5b7b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="cl5xc3tem wm-shadow"/><path class="r0-t1lmjx"/><path class="f15ji_bfs"/><path class="wbggg5b7b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:book-heart"} {...others} />);
}

export default Component;
