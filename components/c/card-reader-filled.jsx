import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/im4v54b_z.css';
import '../../css/a/avfavqb_d.css';
import '../../css/n/n5yab0b8f.css';
import '../../css/k/kste-rbxx.css';
import '../../css/a/amylg02cv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGoENRde7w" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="im4v54b_z"/><path class="avfavqb_d"/></mask><g mask="url(#SVGoENRde7w)"><path class="n5yab0b8f"/><path class="kste-rbxx"/></g><path class="amylg02cv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:card-reader-filled"} {...others} />);
}

export default Component;
