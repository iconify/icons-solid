import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/el3xd7brk.css';
import '../../css/a/apenfn7fs.css';
import '../../css/x/xxme0bc9p.css';
import '../../css/d/dm5zqjbbh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="el3xd7brk"/><path class="apenfn7fs"/><path class="xxme0bc9p"/><path class="dm5zqjbbh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hierarchy-3-twotone"} {...others} />);
}

export default Component;
