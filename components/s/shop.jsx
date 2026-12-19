import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yxm-18b5w.css';
import '../../css/q/q2i6xwf2h.css';
import '../../css/n/n9utpm9oa.css';
import '../../css/w/w7q-x-n7h.css';
import '../../css/e/eil9on8vo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yxm-18b5w"/><path class="q2i6xwf2h"/><path class="n9utpm9oa"/><path class="w7q-x-n7h"/><path class="eil9on8vo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shop"} {...others} />);
}

export default Component;
