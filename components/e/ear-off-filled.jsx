import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/b/b7au7kbrh.css';
import '../../css/e/ekrtclbdn.css';
import '../../css/z/zm4ovxbqv.css';
import '../../css/z/zgn6-1bta.css';
import '../../css/p/pamty9byb.css';
import '../../css/t/trsgbbb3u.css';
import '../../css/c/c6zc9-udu.css';
import '../../css/v/vdcorfb6s.css';
import '../../css/h/h5aasnoaq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGd53VAcAQ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="b7au7kbrh"/><path class="ekrtclbdn"/></mask><mask id="SVGzf0kXeFY" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="zm4ovxbqv"/></mask><g mask="url(#SVGd53VAcAQ)"><path class="zgn6-1bta"/></g><path class="pamty9byb"/><path class="trsgbbb3u"/><path class="c6zc9-udu"/><g mask="url(#SVGzf0kXeFY)"><path class="vdcorfb6s"/></g><g mask="url(#SVGzf0kXeFY)"><path class="h5aasnoaq"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ear-off-filled"} {...others} />);
}

export default Component;
