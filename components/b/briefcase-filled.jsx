import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/x/xeqzlj-lu.css';
import '../../css/f/f7ej868bw.css';
import '../../css/j/j9xcj-jwz.css';
import '../../css/v/veojbacef.css';
import '../../css/h/hk8_rhbyh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG5RDWVdAP" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="xeqzlj-lu"/></mask><mask id="SVGLoQpAbVx" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="f7ej868bw"/></mask><g mask="url(#SVG5RDWVdAP)"><path class="j9xcj-jwz"/><path class="veojbacef"/></g><g mask="url(#SVGLoQpAbVx)"><path class="hk8_rhbyh"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:briefcase-filled"} {...others} />);
}

export default Component;
