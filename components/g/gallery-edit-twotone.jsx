import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s__8w9brr.css';
import '../../css/a/anbeooe_n.css';
import '../../css/z/zo0lxc0tc.css';
import '../../css/z/zhdkqnj6z.css';
import '../../css/r/r0-34wdpx.css';
import '../../css/a/aqt_srb8c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="s__8w9brr"/><path class="anbeooe_n"/><g class="zo0lxc0tc"><path class="zhdkqnj6z"/><path class="r0-34wdpx"/></g><path class="aqt_srb8c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gallery-edit-twotone"} {...others} />);
}

export default Component;
