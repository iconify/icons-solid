import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kh8j08bag.css';
import '../../css/b/bk1w1wbvo.css';
import '../../css/v/v9hynznnq.css';
import '../../css/f/flcvngbuy.css';
import '../../css/y/yqfg01yid.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="kh8j08bag"/><path class="bk1w1wbvo"/><path class="v9hynznnq"/><path class="flcvngbuy"/><path class="yqfg01yid"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cloud-rain-heavy"} {...others} />);
}

export default Component;
