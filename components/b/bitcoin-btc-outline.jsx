import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/muh2glplc.css';
import '../../css/g/g49dzibdg.css';
import '../../css/e/e4pz_fbqc.css';
import '../../css/g/gjcn0zgzi.css';
import '../../css/v/v-enilx8v.css';
import '../../css/y/yil42obex.css';
import '../../css/q/qqz735b9x.css';
import '../../css/g/gd-sk7b1q.css';
import '../../css/c/cxnikugma.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="muh2glplc"/><path class="g49dzibdg"/><path class="e4pz_fbqc"/><path class="gjcn0zgzi"/><path class="v-enilx8v"/><path class="yil42obex"/><path class="qqz735b9x"/><path class="gd-sk7b1q"/><path class="cxnikugma"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bitcoin-btc-outline"} {...others} />);
}

export default Component;
