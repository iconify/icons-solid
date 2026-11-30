import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/h/h1wmbfexk.css';
import '../../css/j/jf7w40h1q.css';
import '../../css/y/yykwe1bxo.css';
import '../../css/z/zmj_j483f.css';
import '../../css/h/hqvbltfks.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGkHoVne3D" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="h1wmbfexk"/><path class="jf7w40h1q"/></mask><g mask="url(#SVGkHoVne3D)"><path class="yykwe1bxo"/></g><path class="zmj_j483f"/><path class="hqvbltfks"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:dictionary-filled"} {...others} />);
}

export default Component;
