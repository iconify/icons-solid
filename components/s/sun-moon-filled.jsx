import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yai3128vw.css';
import '../../css/q/qm8ddn6jk.css';
import '../../css/x/xhoh5ub6f.css';
import '../../css/l/ls_a-tx5j.css';
import '../../css/j/j_p63l5jc.css';
import '../../css/w/w1wsb1_gf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="yai3128vw"/><path class="qm8ddn6jk"/><path class="xhoh5ub6f"/><path class="ls_a-tx5j"/><path class="j_p63l5jc"/><path class="w1wsb1_gf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:sun-moon-filled"} {...others} />);
}

export default Component;
