import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yl8l3mumv.css';
import '../../css/o/oilpl36ld.css';
import '../../css/f/fldn26bwk.css';
import '../../css/n/nyxpfpcwd.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/m/mvawa_bgi.css';
import '../../css/j/jcf5yeb3a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yl8l3mumv"/><path class="oilpl36ld"/><path class="fldn26bwk"/><path class="nyxpfpcwd"/><g class="n52mgrb1s"><path class="mvawa_bgi"/><path class="jcf5yeb3a"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-receive-twotone"} {...others} />);
}

export default Component;
