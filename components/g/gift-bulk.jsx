import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mqsm6qb7z.css';
import '../../css/c/c5mf0sgjz.css';
import '../../css/p/p0mx1xs6k.css';
import '../../css/b/b2mfl-vdp.css';
import '../../css/x/xcu95wb5r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="mqsm6qb7z"/><path class="c5mf0sgjz"/><path class="p0mx1xs6k"/><path class="b2mfl-vdp"/><path class="xcu95wb5r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gift-bulk"} {...others} />);
}

export default Component;
