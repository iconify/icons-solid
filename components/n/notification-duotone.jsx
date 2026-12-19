import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/ejc2--bvp.css';
import '../../css/z/zxqxu6bol.css';
import '../../css/a/apkiv1b5j.css';
import '../../css/v/vogjkubxe.css';
import '../../css/h/h7n4tv2mk.css';
import '../../css/u/uq_beggwb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ejc2--bvp"/><path class="zxqxu6bol"/><path class="apkiv1b5j"/></g><path class="vogjkubxe"/><path class="h7n4tv2mk"/><path class="uq_beggwb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:notification-duotone"} {...others} />);
}

export default Component;
