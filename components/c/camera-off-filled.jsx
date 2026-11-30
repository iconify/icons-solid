import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/x/x4kwi3b7d.css';
import '../../css/u/uo2gp_b6b.css';
import '../../css/m/mc8-p4bah.css';
import '../../css/g/gmkzlvk5r.css';
import '../../css/t/tp561pbmx.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/p/p1uo4pwjj.css';
import '../../css/a/azswvzbma.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGXtrLCdWo" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="x4kwi3b7d"/><path class="uo2gp_b6b"/></mask><mask id="SVGrLnxAd4g" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="mc8-p4bah"/></mask><g mask="url(#SVGXtrLCdWo)"><path class="gmkzlvk5r"/></g><g mask="url(#SVGrLnxAd4g)"><path class="tp561pbmx"/></g><g mask="url(#SVGrLnxAd4g)"><path class="sxs-rfblv"/></g><path class="p1uo4pwjj"/><path class="azswvzbma"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:camera-off-filled"} {...others} />);
}

export default Component;
