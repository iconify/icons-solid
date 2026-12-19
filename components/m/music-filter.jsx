import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q4caoeezv.css';
import '../../css/e/e392gob0v.css';
import '../../css/f/fg1kbwnqr.css';
import '../../css/t/t-ttnbcye.css';
import '../../css/t/tkev98klk.css';
import '../../css/s/sckm-4_kt.css';
import '../../css/h/h7sne13db.css';
import '../../css/o/o_c-8jbdf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q4caoeezv"/><path class="e392gob0v"/><path class="fg1kbwnqr"/><path class="t-ttnbcye"/><path class="tkev98klk"/><path class="sckm-4_kt"/><path class="h7sne13db"/><path class="o_c-8jbdf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-filter"} {...others} />);
}

export default Component;
