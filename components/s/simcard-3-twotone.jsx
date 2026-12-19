import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v6ytlsbvf.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/h/hqdxi7b2j.css';
import '../../css/l/ldk11jbdi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v6ytlsbvf"/><g class="n52mgrb1s"><path class="hqdxi7b2j"/><path class="ldk11jbdi"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:simcard-3-twotone"} {...others} />);
}

export default Component;
