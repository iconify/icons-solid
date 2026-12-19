import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bkqflubgu.css';
import '../../css/p/psp21lhhm.css';
import '../../css/g/geigmf2of.css';
import '../../css/h/hwp43_bxk.css';
import '../../css/r/rth9do7hg.css';
import '../../css/u/usv79-6wk.css';
import '../../css/h/hsfg_bkna.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bkqflubgu"/><path class="psp21lhhm"/><path class="geigmf2of"/><path class="hwp43_bxk"/><path class="rth9do7hg"/><path class="usv79-6wk"/><path class="hsfg_bkna"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-favorite-broken"} {...others} />);
}

export default Component;
