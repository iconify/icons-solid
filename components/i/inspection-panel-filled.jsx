import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/n/nzqlmqb5s.css';
import '../../css/n/ngf-xqbxg.css';
import '../../css/l/lrg5-u4ud.css';
import '../../css/g/g96f28t2v.css';
import '../../css/m/m0w9ellyr.css';
import '../../css/i/irrffbcbq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGBcS0Tcmg" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="nzqlmqb5s"/><path class="ngf-xqbxg"/><path class="lrg5-u4ud"/><path class="g96f28t2v"/></mask><g mask="url(#SVGBcS0Tcmg)"><path class="m0w9ellyr"/><path class="irrffbcbq"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:inspection-panel-filled"} {...others} />);
}

export default Component;
