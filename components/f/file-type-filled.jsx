import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/x/xg70h8wse.css';
import '../../css/r/ru-vmyirg.css';
import '../../css/s/sxxazbbjm.css';
import '../../css/k/ka0oydbdt.css';
import '../../css/o/oge_lhbou.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG7S48LcCf" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/><path class="xg70h8wse"/><path class="ru-vmyirg"/><path class="sxxazbbjm"/></mask><g mask="url(#SVG7S48LcCf)"><path class="ka0oydbdt"/><path class="oge_lhbou"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-type-filled"} {...others} />);
}

export default Component;
