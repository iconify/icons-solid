import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yl8l3mumv.css';
import '../../css/y/yukgyyblv.css';
import '../../css/z/zwpmbxwgr.css';
import '../../css/n/nyxpfpcwd.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/n/nspg68tbq.css';
import '../../css/t/t1zhfnb_q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yl8l3mumv"/><path class="yukgyyblv"/><path class="zwpmbxwgr"/><path class="nyxpfpcwd"/><g class="n52mgrb1s"><path class="nspg68tbq"/><path class="t1zhfnb_q"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-send-twotone"} {...others} />);
}

export default Component;
