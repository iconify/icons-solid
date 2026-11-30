import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/q/qo4a4ub3c.css';
import '../../css/c/caqoa8cru.css';
import '../../css/x/xpvg03soj.css';
import '../../css/j/je601vgdl.css';
import '../../css/g/gme1ggm9b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGrhnMeS3O" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="qo4a4ub3c"/></mask><mask id="SVG2jZS6dUQ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="caqoa8cru"/></mask><g mask="url(#SVGrhnMeS3O)"><path class="xpvg03soj"/><path class="je601vgdl"/></g><g mask="url(#SVG2jZS6dUQ)"><path class="gme1ggm9b"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:leaf-filled"} {...others} />);
}

export default Component;
