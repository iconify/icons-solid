import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jfh0opbjw.css';
import '../../css/h/h9ak3ebke.css';
import '../../css/n/nph_q5mcj.css';
import '../../css/h/hg9brk9bk.css';
import '../../css/y/yiq7nhf7t.css';
import '../../css/e/e1-21wt_n.css';
import '../../css/q/q8u4kkbff.css';
import '../../css/m/m7ny7hb1j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGlCgt2bzP" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="jfh0opbjw"/></mask><mask id="SVGAfFrEbCt" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="h9ak3ebke"/></mask><g mask="url(#SVGlCgt2bzP)"><path class="nph_q5mcj"/></g><g mask="url(#SVGAfFrEbCt)"><path class="hg9brk9bk"/></g><path class="yiq7nhf7t"/><path class="e1-21wt_n"/><path class="q8u4kkbff"/><path class="m7ny7hb1j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:circle-letter-p-off-filled"} {...others} />);
}

export default Component;
