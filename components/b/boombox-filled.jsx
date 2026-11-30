import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/f/fswvz8bgx.css';
import '../../css/z/z0r0djbci.css';
import '../../css/z/za4g4rysy.css';
import '../../css/x/x4hpl5biy.css';
import '../../css/i/iazormbnr.css';
import '../../css/g/gj2l4zb9l.css';
import '../../css/e/eg_dljfrc.css';
import '../../css/p/pxj9zg10w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGqOzRtcAT" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="fswvz8bgx"/><path class="z0r0djbci"/></mask><g mask="url(#SVGqOzRtcAT)"><path class="za4g4rysy"/><path class="x4hpl5biy"/></g><path class="iazormbnr"/><path class="gj2l4zb9l"/><path class="eg_dljfrc"/><path class="pxj9zg10w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:boombox-filled"} {...others} />);
}

export default Component;
