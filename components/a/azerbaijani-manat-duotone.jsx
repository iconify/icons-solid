import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jzf381bfh.css';
import '../../css/n/n5vstr2pv.css';
import '../../css/r/r7xk8o29f.css';
import '../../css/h/h6xh0nv0q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="jzf381bfh"/><path class="n5vstr2pv"/><path class="r7xk8o29f"/><path class="h6xh0nv0q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:azerbaijani-manat-duotone"} {...others} />);
}

export default Component;
