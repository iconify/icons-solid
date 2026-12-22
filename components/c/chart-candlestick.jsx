import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/y88rnn_9n.css';
import '../../css/m/mzsdc74hz.css';
import '../../css/w/wl2byubsf.css';
import '../../css/o/owzep3bon.css';
import '../../css/k/kh27orbhb.css';
import '../../css/p/pdm-__bhh.css';
import '../../css/t/toqyxejhp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="y88rnn_9n"/><path class="mzsdc74hz"/><path class="wl2byubsf"/><path class="owzep3bon"/><path class="kh27orbhb"/><path class="pdm-__bhh"/><path class="toqyxejhp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:chart-candlestick"} {...others} />);
}

export default Component;
