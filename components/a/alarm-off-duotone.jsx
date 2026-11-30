import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wgq2vpjgt.css';
import '../../css/p/p3mdr278n.css';
import '../../css/e/e83send_v.css';
import '../../css/k/kfu89acrg.css';
import '../../css/z/zv92sbb2c.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/c/ck0hoc4bb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wgq2vpjgt"/><path class="p3mdr278n"/><path class="e83send_v"/><path class="kfu89acrg"/><path class="zv92sbb2c"/><path class="sxs-rfblv"/><path class="ck0hoc4bb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:alarm-off-duotone"} {...others} />);
}

export default Component;
