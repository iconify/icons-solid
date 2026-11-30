import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/f/fumj_u37a.css';
import '../../css/f/f2v3l-brh.css';
import '../../css/w/wn6iv0bir.css';
import '../../css/i/ilpb0tbqc.css';
import '../../css/n/niumdbq7j.css';
import '../../css/v/v8bo_sbec.css';
import '../../css/k/kgjm_ubjs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGY2WTdeHA" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="fumj_u37a"/><path class="f2v3l-brh"/></mask><g mask="url(#SVGY2WTdeHA)"><path class="wn6iv0bir"/></g><path class="ilpb0tbqc"/><path class="niumdbq7j"/><path class="v8bo_sbec"/><path class="kgjm_ubjs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:can-soda-filled"} {...others} />);
}

export default Component;
