import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/z/zah-4-5bt.css';
import '../../css/r/r9hdpjoqj.css';
import '../../css/o/o5_iqvuvh.css';
import '../../css/i/inz_wf4tj.css';
import '../../css/y/yi2aapbfe.css';
import '../../css/y/yt16t3pmj.css';
import '../../css/h/hx8-69b5i.css';
import '../../css/n/njf2o3w5x.css';
import '../../css/t/tv2wpzrki.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="zah-4-5bt"/><path class="r9hdpjoqj"/><path class="o5_iqvuvh"/><path class="inz_wf4tj wm-shine"/><path class="wm-k yi2aapbfe"/><path class="yt16t3pmj"/><path class="hx8-69b5i"/><path class="njf2o3w5x"/><path class="tv2wpzrki wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:snake"} {...others} />);
}

export default Component;
