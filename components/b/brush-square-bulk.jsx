import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bky1k3b6d.css';
import '../../css/p/plisy6bhg.css';
import '../../css/p/pv_xfzfpd.css';
import '../../css/u/uoef0ib7i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="bky1k3b6d"/><path class="plisy6bhg"/><path class="pv_xfzfpd"/><path class="uoef0ib7i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brush-square-bulk"} {...others} />);
}

export default Component;
