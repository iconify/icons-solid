import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/c/cg9b0oh7g.css';
import '../../css/b/bstxfbc9v.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/n/nohabaccn.css';
import '../../css/y/yx_yucctm.css';
import '../../css/b/bdbllrsin.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="cg9b0oh7g"/><path class="bstxfbc9v"/><g class="n52mgrb1s"><path class="nohabaccn"/><path class="yx_yucctm"/></g><path class="bdbllrsin"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gallery-remove-twotone"} {...others} />);
}

export default Component;
