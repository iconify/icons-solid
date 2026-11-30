import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/p/ptokzwjjc.css';
import '../../css/v/vz5_96p_s.css';
import '../../css/d/dz6hegb0z.css';
import '../../css/k/kw5m91bzw.css';
import '../../css/q/qza_qbsdo.css';
import '../../css/v/vi6y1lb4b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG92QCGerD" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ptokzwjjc"/></mask><mask id="SVGlSro6car" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="vz5_96p_s"/></mask><g mask="url(#SVG92QCGerD)"><path class="dz6hegb0z"/></g><g mask="url(#SVGlSro6car)"><path class="kw5m91bzw"/></g><path class="qza_qbsdo"/><path class="vi6y1lb4b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:layer-arrow-up-filled"} {...others} />);
}

export default Component;
