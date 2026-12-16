import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/y/y2zowsvrf.css';
import '../../css/h/heqf7xqdr.css';
import '../../css/x/xsdje2vkk.css';
import '../../css/j/jqnrj60_w.css';
import '../../css/n/nalddwb-a.css';
import '../../css/h/h8ox0gbkz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wm-shadow y2zowsvrf"/><path class="heqf7xqdr"/><path class="xsdje2vkk"/><path class="jqnrj60_w"/><path class="nalddwb-a"/><path class="h8ox0gbkz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:avocado"} {...others} />);
}

export default Component;
