import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/f/f-gkwqbhf.css';
import '../../css/p/p7wfjwbqe.css';
import '../../css/t/t1ty_zz_q.css';
import '../../css/r/rdaeqqk-a.css';
import '../../css/x/xcdwuacih.css';
import '../../css/u/ueirvklde.css';
import '../../css/h/hxbnt1b7c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="f-gkwqbhf"/><path class="p7wfjwbqe"/><path class="t1ty_zz_q"/><path class="rdaeqqk-a"/><path class="xcdwuacih"/><path class="ueirvklde"/><path class="hxbnt1b7c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:government-building"} {...others} />);
}

export default Component;
