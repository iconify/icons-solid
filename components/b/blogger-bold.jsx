import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gvct26cye.css';
import '../../css/r/rw6gqgg_y.css';
import '../../css/n/n7an6bb3w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="gvct26cye"/><path class="rw6gqgg_y"/><path class="n7an6bb3w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:blogger-bold"} {...others} />);
}

export default Component;
