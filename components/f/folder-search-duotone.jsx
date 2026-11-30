import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b6ii-fb3l.css';
import '../../css/s/srjde3olc.css';
import '../../css/y/y5gsydb2d.css';
import '../../css/b/bd4o-q5fz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="b6ii-fb3l"/><path class="srjde3olc"/><path class="y5gsydb2d"/><path class="bd4o-q5fz"/><path class="srjde3olc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:folder-search-duotone"} {...others} />);
}

export default Component;
