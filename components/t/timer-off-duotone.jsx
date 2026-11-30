import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g8dyo8bbq.css';
import '../../css/z/zo_27nb6c.css';
import '../../css/k/k3zmkdboi.css';
import '../../css/s/s8-s61bjk.css';
import '../../css/o/o7bl2lfoo.css';
import '../../css/k/k6c3mtgma.css';
import '../../css/g/gybm8laet.css';
import '../../css/b/bkt4fnbwr.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/c/c7ekmg1dr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="g8dyo8bbq"/><path class="zo_27nb6c"/><path class="k3zmkdboi"/><path class="s8-s61bjk"/><path class="o7bl2lfoo"/><path class="k6c3mtgma"/><path class="gybm8laet"/><path class="bkt4fnbwr"/><path class="sxs-rfblv"/><path class="c7ekmg1dr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:timer-off-duotone"} {...others} />);
}

export default Component;
