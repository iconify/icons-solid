import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/evd_udn_h.css';
import '../../css/a/aazffkb2f.css';
import '../../css/b/bz_gadczn.css';
import '../../css/o/o0jt99bwu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="evd_udn_h"/><path class="aazffkb2f"/><path class="bz_gadczn"/><path class="o0jt99bwu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:timer-start"} {...others} />);
}

export default Component;
