import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/gpfi7vw0u.css';
import '../../css/n/nep9skb7w.css';
import '../../css/t/teg67p1xc.css';
import '../../css/l/llodcgbcl.css';
import '../../css/g/g22ksobnl.css';
import '../../css/e/ekpv52oqp.css';
import '../../css/f/f4h7dlbmh.css';
import '../../css/o/oz4ikv53r.css';
import '../../css/m/mqecgj1ch.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGIAzVxeyL" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="gpfi7vw0u"/></mask><g mask="url(#SVGIAzVxeyL)"><path class="nep9skb7w"/><path class="teg67p1xc"/></g><path class="llodcgbcl"/><path class="g22ksobnl"/><path class="ekpv52oqp"/><path class="f4h7dlbmh"/><path class="oz4ikv53r"/><path class="mqecgj1ch"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:wand-filled"} {...others} />);
}

export default Component;
