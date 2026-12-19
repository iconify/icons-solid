import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/ear1rg0hi.css';
import '../../css/s/s34rq93sw.css';
import '../../css/w/w0fgrbcdc.css';
import '../../css/d/dt8co8bay.css';
import '../../css/k/kfrzj4-hf.css';
import '../../css/i/i3djyfb-j.css';
import '../../css/u/udtxpkbxw.css';
import '../../css/y/yivgbxbyv.css';
import '../../css/y/yuepjcczu.css';
import '../../css/w/waitlubgu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ear1rg0hi"/><path class="s34rq93sw"/><path class="w0fgrbcdc"/><path class="dt8co8bay"/><path class="kfrzj4-hf"/></g><path class="i3djyfb-j"/><path class="udtxpkbxw"/><path class="yivgbxbyv"/><path class="yuepjcczu"/><path class="waitlubgu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:format-circle-duotone"} {...others} />);
}

export default Component;
