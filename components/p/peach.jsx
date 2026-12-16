import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/zuownnbmu.css';
import '../../css/e/e-j4deasb.css';
import '../../css/p/pbqel1eiz.css';
import '../../css/p/p6vk5zb3z.css';
import '../../css/b/b5cs2xigu.css';
import '../../css/z/z21s9pq6z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wm-shadow zuownnbmu"/><path class="e-j4deasb"/><path class="pbqel1eiz"/><path class="p6vk5zb3z"/><path class="b5cs2xigu"/><path class="z21s9pq6z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:peach"} {...others} />);
}

export default Component;
