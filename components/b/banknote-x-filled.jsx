import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/b/bsu3wtblt.css';
import '../../css/r/rtwxhbwcj.css';
import '../../css/t/tt386hblo.css';
import '../../css/l/l9nc7mizg.css';
import '../../css/w/wzbtc512b.css';
import '../../css/y/y3zi9tbzv.css';
import '../../css/p/pxjwqg17d.css';
import '../../css/p/p2hdbu2-v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGJ477geur" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="bsu3wtblt"/><path class="rtwxhbwcj"/></mask><g mask="url(#SVGJ477geur)"><path class="tt386hblo"/><path class="l9nc7mizg"/><path class="wzbtc512b"/></g><path class="y3zi9tbzv"/><path class="pxjwqg17d"/><path class="p2hdbu2-v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:banknote-x-filled"} {...others} />);
}

export default Component;
