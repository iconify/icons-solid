import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/msshq9bkn.css';
import '../../css/y/y2tm3rb6c.css';
import '../../css/w/wtz5p1b_b.css';
import '../../css/s/s9s2u1kjb.css';
import '../../css/z/zsv7tgr5e.css';
import '../../css/n/n4q2-0w7x.css';
import '../../css/x/xdy-s6bcx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="msshq9bkn"/><path class="y2tm3rb6c"/><path class="wtz5p1b_b"/><path class="s9s2u1kjb"/><path class="zsv7tgr5e"/><path class="n4q2-0w7x"/><path class="xdy-s6bcx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-library-2-broken"} {...others} />);
}

export default Component;
