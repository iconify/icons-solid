import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/r/r8f_p-b7z.css';
import '../../css/k/kfjoj9bfo.css';
import '../../css/n/n0o7ixb_w.css';
import '../../css/z/zict2q9lv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG4Cm69bPt" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="r8f_p-b7z"/><path class="kfjoj9bfo"/></mask><g mask="url(#SVG4Cm69bPt)"><path class="n0o7ixb_w"/><path class="zict2q9lv"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:credit-card-filled"} {...others} />);
}

export default Component;
