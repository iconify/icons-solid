import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h2lqqcctq.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/a/a5tgygblr.css';
import '../../css/x/x3sflacnk.css';
import '../../css/a/a3r83ly1q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="h2lqqcctq"/><path class="sxs-rfblv"/><path class="a5tgygblr"/><path class="x3sflacnk"/><path class="a3r83ly1q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:lightbulb-off"} {...others} />);
}

export default Component;
