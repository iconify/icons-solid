import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rtf76ccgv.css';
import '../../css/f/f20zuk91b.css';
import '../../css/n/nlfqqub6j.css';
import '../../css/v/v6gj7fbjk.css';
import '../../css/s/sqe4gwbsb.css';
import '../../css/y/yar-jxbna.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rtf76ccgv"/><path class="f20zuk91b"/><path class="nlfqqub6j"/><path class="v6gj7fbjk"/><path class="sqe4gwbsb"/><path class="yar-jxbna"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-remove-broken"} {...others} />);
}

export default Component;
