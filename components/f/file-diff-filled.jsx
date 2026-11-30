import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/i9shobb7y.css';
import '../../css/u/u0nj0mb2n.css';
import '../../css/b/b3dm0bqhm.css';
import '../../css/k/ka0oydbdt.css';
import '../../css/o/oge_lhbou.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG39M4DeQx" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="i9shobb7y"/><path class="u0nj0mb2n"/><path class="b3dm0bqhm"/></mask><g mask="url(#SVG39M4DeQx)"><path class="ka0oydbdt"/><path class="oge_lhbou"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-diff-filled"} {...others} />);
}

export default Component;
