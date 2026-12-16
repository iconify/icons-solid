import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s3jff5zrr.css';
import '../../css/e/exr3o9cqw.css';
import '../../css/j/j_hxqgh5l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="s3jff5zrr wm-k"/><path class="exr3o9cqw wm-k"/><circle class="j_hxqgh5l wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:rakhi-solid"} {...others} />);
}

export default Component;
