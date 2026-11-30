import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/i/ib5viabzr.css';
import '../../css/m/mx_i_xbcx.css';
import '../../css/o/o1392yr2z.css';
import '../../css/w/w03sjqb1l.css';
import '../../css/o/oxtjh54rr.css';
import '../../css/j/jgjwxob-x.css';
import '../../css/m/m46eq6b7w.css';
import '../../css/n/n_a4q291f.css';
import '../../css/x/xrzx01bdc.css';
import '../../css/b/bayde580v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="ib5viabzr"/><path class="mx_i_xbcx"/><path class="o1392yr2z"/><path class="w03sjqb1l"/><path class="oxtjh54rr"/><path class="jgjwxob-x"/><path class="m46eq6b7w"/><path class="n_a4q291f"/><path class="xrzx01bdc"/><path class="bayde580v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:biohazard-duotone"} {...others} />);
}

export default Component;
