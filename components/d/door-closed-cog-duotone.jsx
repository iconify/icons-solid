import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kvuubb09j.css';
import '../../css/n/n73pbuwgr.css';
import '../../css/e/eshev7bjf.css';
import '../../css/d/dt6qzvb9n.css';
import '../../css/u/ugzve_8iv.css';
import '../../css/z/z-otm0wtp.css';
import '../../css/k/k6nm-wlqw.css';
import '../../css/k/k3cbz8bac.css';
import '../../css/g/g7-b7bc5q.css';
import '../../css/w/w1rbgwb6l.css';
import '../../css/u/u-vdlxboy.css';
import '../../css/t/tydyoellp.css';
import '../../css/w/w86mmpmor.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="kvuubb09j"/><path class="n73pbuwgr"/><path class="eshev7bjf"/><path class="dt6qzvb9n"/><path class="ugzve_8iv"/><path class="z-otm0wtp"/><path class="k6nm-wlqw"/><path class="k3cbz8bac"/><path class="g7-b7bc5q"/><path class="w1rbgwb6l"/><path class="u-vdlxboy"/><path class="tydyoellp"/><path class="w86mmpmor"/><path class="n73pbuwgr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:door-closed-cog-duotone"} {...others} />);
}

export default Component;
