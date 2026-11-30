import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z1gfwxbzs.css';
import '../../css/u/u9gt4zbtb.css';
import '../../css/s/sqfdws_dg.css';
import '../../css/g/g6454d32t.css';
import '../../css/t/tv-oss_in.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="z1gfwxbzs"/><path class="u9gt4zbtb"/><path class="sqfdws_dg"/><path class="u9gt4zbtb"/><path class="g6454d32t"/><path class="tv-oss_in"/><path class="sqfdws_dg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:image-play-duotone"} {...others} />);
}

export default Component;
