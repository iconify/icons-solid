import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yedtu3oav.css';
import '../../css/a/aqnz0ccrt.css';
import '../../css/p/pjilptboh.css';
import '../../css/t/t_9he3b8t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="yedtu3oav"/><path class="aqnz0ccrt"/><path class="pjilptboh"/><path class="t_9he3b8t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:move-3d"} {...others} />);
}

export default Component;
