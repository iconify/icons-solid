import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/t/t5aos020g.css';
import '../../css/e/eeudbyofl.css';
import '../../css/w/wkedy3bvd.css';
import '../../css/u/u7bp-4bkn.css';
import '../../css/k/ka0oydbdt.css';
import '../../css/o/oge_lhbou.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGakp4zeLH" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/><path class="t5aos020g"/><path class="eeudbyofl"/><path class="wkedy3bvd"/><path class="u7bp-4bkn"/></mask><g mask="url(#SVGakp4zeLH)"><path class="ka0oydbdt"/><path class="oge_lhbou"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-spreadsheet-filled"} {...others} />);
}

export default Component;
