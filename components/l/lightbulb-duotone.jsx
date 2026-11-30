import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e3qeu6e-l.css';
import '../../css/v/v50hgrbqv.css';
import '../../css/x/x3sflacnk.css';
import '../../css/a/a3r83ly1q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="e3qeu6e-l"/><path class="v50hgrbqv"/><path class="x3sflacnk"/><path class="a3r83ly1q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:lightbulb-duotone"} {...others} />);
}

export default Component;
