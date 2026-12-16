import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/csi4nrboc.css';
import '../../css/v/vkyxmwb8v.css';
import '../../css/y/y1pvkflae.css';
import '../../css/r/r9t9bxb_l.css';
import '../../css/g/g5g9ul5nz.css';
import '../../css/k/ku_ubxvvj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><circle class="csi4nrboc"/><path class="vkyxmwb8v wm-a"/><path class="wm-a y1pvkflae"/><circle class="r9t9bxb_l"/><path class="g5g9ul5nz"/><path class="ku_ubxvvj wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:avatar-baby-duo"} {...others} />);
}

export default Component;
