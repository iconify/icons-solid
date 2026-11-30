import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y7cridb5n.css';
import '../../css/k/kk51i4_oo.css';
import '../../css/d/dq6xx6blx.css';
import '../../css/i/ia67wptoe.css';
import '../../css/w/w57m1rbdq.css';
import '../../css/m/m4ls09bbi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="y7cridb5n"/><path class="kk51i4_oo"/><path class="dq6xx6blx"/><path class="ia67wptoe"/><path class="w57m1rbdq"/><path class="m4ls09bbi"/><path class="kk51i4_oo"/><path class="dq6xx6blx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:user-key-duotone"} {...others} />);
}

export default Component;
