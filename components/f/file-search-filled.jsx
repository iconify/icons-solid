import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/z/zdg00-o9m.css';
import '../../css/i/iqsh3zbip.css';
import '../../css/k/ka0oydbdt.css';
import '../../css/o/oge_lhbou.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGUuj74bvM" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/><path class="zdg00-o9m"/><path class="iqsh3zbip"/></mask><g mask="url(#SVGUuj74bvM)"><path class="ka0oydbdt"/><path class="oge_lhbou"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-search-filled"} {...others} />);
}

export default Component;
