import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q2i6xwf2h.css';
import '../../css/n/n9utpm9oa.css';
import '../../css/w/w7q-x-n7h.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/l/l3zw6qbqj.css';
import '../../css/e/eil9on8vo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q2i6xwf2h"/><path class="n9utpm9oa"/><path class="w7q-x-n7h"/><g class="n52mgrb1s"><path class="l3zw6qbqj"/><path class="eil9on8vo"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shop-twotone"} {...others} />);
}

export default Component;
