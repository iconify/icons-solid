import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/m/mlak60zty.css';
import '../../css/p/p3ddc4bei.css';
import '../../css/p/pock0672v.css';
import '../../css/u/utm_nybnz.css';
import '../../css/k/kgj-2cc9w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGv7zvneQJ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="mlak60zty"/><path class="p3ddc4bei"/><path class="pock0672v"/></mask><g mask="url(#SVGv7zvneQJ)"><path class="utm_nybnz"/><path class="kgj-2cc9w"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:receipt-indian-rupee-filled"} {...others} />);
}

export default Component;
