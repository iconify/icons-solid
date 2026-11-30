import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/ckqsdbbvs.css';
import '../../css/s/s8-s61bjk.css';
import '../../css/c/cjgg13h7w.css';
import '../../css/j/jypeqbb0n.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/w/wq22e__sj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ckqsdbbvs"/><path class="s8-s61bjk"/><path class="cjgg13h7w"/><path class="jypeqbb0n"/><path class="sxs-rfblv"/><path class="wq22e__sj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bluetooth-off-duotone"} {...others} />);
}

export default Component;
