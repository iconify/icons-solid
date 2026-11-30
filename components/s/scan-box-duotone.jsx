import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/e/etsi054qe.css';
import '../../css/q/q_4zbdg2i.css';
import '../../css/e/e57mllb1i.css';
import '../../css/f/fcazsdb1u.css';
import '../../css/b/bxva34boi.css';
import '../../css/b/bm2xoybqz.css';
import '../../css/p/pp2rfmb2h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="etsi054qe"/><path class="q_4zbdg2i"/><path class="e57mllb1i"/><path class="fcazsdb1u"/><path class="bxva34boi"/><path class="bm2xoybqz"/><path class="pp2rfmb2h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:scan-box-duotone"} {...others} />);
}

export default Component;
