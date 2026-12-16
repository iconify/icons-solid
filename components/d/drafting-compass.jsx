import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h6qwt7bit.css';
import '../../css/a/a7bh-152p.css';
import '../../css/b/bgm-umbyn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="h6qwt7bit wm-a"/><path class="a7bh-152p"/><path class="bgm-umbyn wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:drafting-compass"} {...others} />);
}

export default Component;
