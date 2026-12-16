import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/v/v9d245bmz.css';
import '../../css/n/n2674pbhw.css';
import '../../css/g/gagcjmjqf.css';
import '../../css/v/vub_xg_ur.css';
import '../../css/r/rv7jx_3dy.css';
import '../../css/d/dtkp11-2n.css';
import '../../css/m/mw561-2it.css';
import '../../css/a/aoqjeob2s.css';
import '../../css/v/vuoj88y-n.css';
import '../../css/l/lvdqtzbdf.css';
import '../../css/k/kbgozsbzo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="v9d245bmz wm-shadow"/><path class="n2674pbhw"/><path class="gagcjmjqf"/><path class="vub_xg_ur"/><path class="rv7jx_3dy wm-shine"/><path class="dtkp11-2n wm-s"/><path class="mw561-2it wm-s"/><path class="aoqjeob2s wm-s"/><path class="vuoj88y-n wm-s"/><path class="lvdqtzbdf wm-s"/><path class="kbgozsbzo wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:folder-pen"} {...others} />);
}

export default Component;
