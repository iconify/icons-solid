import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/buw6aibjf.css';
import '../../css/r/rlgz_hgem.css';
import '../../css/t/tprg6ib3t.css';
import '../../css/n/n_y7gyxmg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="buw6aibjf"/><path class="rlgz_hgem"/><path class="tprg6ib3t"/><path class="n_y7gyxmg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:simcard-outline"} {...others} />);
}

export default Component;
