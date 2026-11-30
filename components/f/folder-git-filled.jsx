import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/n/np7mm-vyb.css';
import '../../css/x/xa7096btj.css';
import '../../css/i/iro8rjb1y.css';
import '../../css/r/rbu63mbgy.css';
import '../../css/v/vdre5g_ef.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGZeBozdpn" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="np7mm-vyb"/><path class="xa7096btj"/><path class="iro8rjb1y"/></mask><g mask="url(#SVGZeBozdpn)"><path class="rbu63mbgy"/><path class="vdre5g_ef"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:folder-git-filled"} {...others} />);
}

export default Component;
