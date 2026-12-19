import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/gkknzubcw.css';
import '../../css/s/s5j1iurxs.css';
import '../../css/t/trxwhacpy.css';
import '../../css/v/vkg_9sb4w.css';
import '../../css/l/lj3-grbuz.css';
import '../../css/c/ck_jo8d4e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="gkknzubcw"/><path class="s5j1iurxs"/></g><path class="trxwhacpy"/><path class="vkg_9sb4w"/><path class="lj3-grbuz"/><path class="ck_jo8d4e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:heart-add-duotone"} {...others} />);
}

export default Component;
