import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/i/ims1nubvl.css';
import '../../css/x/x3016myum.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/b/bgadcnt-d.css';
import '../../css/s/swoa6rbmv.css';
import '../../css/b/bo2nugbvx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="ims1nubvl"/><path class="x3016myum"/><g class="n52mgrb1s"><path class="bgadcnt-d"/><path class="swoa6rbmv"/></g><path class="bo2nugbvx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-remove-twotone"} {...others} />);
}

export default Component;
