import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/x/xtimcyvgf.css';
import '../../css/n/nfn3t3bwa.css';
import '../../css/g/g-pbrubpv.css';
import '../../css/y/yr327bmjc.css';
import '../../css/n/nbfvwb15e.css';
import '../../css/o/o15teacai.css';
import '../../css/a/a-nmdml3a.css';
import '../../css/z/z2cu1n7fz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGDp1C0dvV" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="xtimcyvgf"/><path class="nfn3t3bwa"/><path class="g-pbrubpv"/><path class="yr327bmjc"/><path class="nbfvwb15e"/><path class="o15teacai"/></mask><g mask="url(#SVGDp1C0dvV)"><path class="a-nmdml3a"/><path class="z2cu1n7fz"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bandage-filled"} {...others} />);
}

export default Component;
