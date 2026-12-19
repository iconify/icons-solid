import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cvypgzfjh.css';
import '../../css/k/krwq6abwt.css';
import '../../css/l/lg-d210nf.css';
import '../../css/s/scco54bfb.css';
import '../../css/n/n5ip8ubqx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="cvypgzfjh"/><path class="krwq6abwt"/><path class="lg-d210nf"/><path class="scco54bfb"/><path class="n5ip8ubqx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-tick-bold"} {...others} />);
}

export default Component;
