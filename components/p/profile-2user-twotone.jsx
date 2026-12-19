import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dpgj43pgm.css';
import '../../css/b/bv0a3_a2t.css';
import '../../css/x/xltv5l6oc.css';
import '../../css/a/arfq5cg_l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dpgj43pgm"/><path class="bv0a3_a2t"/><path class="xltv5l6oc"/><path class="arfq5cg_l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:profile-2user-twotone"} {...others} />);
}

export default Component;
