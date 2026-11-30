import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pbv4_edft.css';
import '../../css/y/ym-35dbjh.css';
import '../../css/n/ndcvk2ssb.css';
import '../../css/e/eerdf3bem.css';
import '../../css/w/w1i-q-bye.css';
import '../../css/o/oufry0boq.css';
import '../../css/y/yf45jzbnw.css';
import '../../css/w/w_crf20ex.css';
import '../../css/m/mq2ipbcij.css';
import '../../css/s/sghkjef1s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="pbv4_edft"/><path class="ym-35dbjh"/><path class="ndcvk2ssb"/><path class="eerdf3bem"/><path class="w1i-q-bye"/><path class="oufry0boq"/><path class="yf45jzbnw"/><path class="w_crf20ex"/><path class="mq2ipbcij"/><path class="sghkjef1s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:speak-duotone"} {...others} />);
}

export default Component;
