import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z6l425bto.css';
import '../../css/q/qsh5k8bnk.css';
import '../../css/x/xt1j18b1p.css';
import '../../css/i/i8m5rhb5x.css';
import '../../css/y/yuqpqzbxa.css';
import '../../css/o/oqgnjqbaq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z6l425bto"/><path class="qsh5k8bnk"/><path class="xt1j18b1p"/><path class="i8m5rhb5x"/><path class="yuqpqzbxa"/><path class="oqgnjqbaq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-time-broken"} {...others} />);
}

export default Component;
