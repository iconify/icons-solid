import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/e7_wcrbaq.css';
import '../../css/i/idejnqb5s.css';
import '../../css/q/q-2g1nlpq.css';
import '../../css/d/dsocvnbno.css';
import '../../css/o/o5o0hsb3y.css';
import '../../css/l/lnd1f_n8a.css';
import '../../css/x/x2jfxqkij.css';
import '../../css/w/wnw9mhu2b.css';
import '../../css/m/mn_-66p2a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="e7_wcrbaq wm-shadow"/><path class="idejnqb5s"/><path class="q-2g1nlpq"/><path class="dsocvnbno"/><path class="o5o0hsb3y"/><path class="lnd1f_n8a"/><path class="x2jfxqkij"/><path class="wnw9mhu2b"/><path class="mn_-66p2a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:bamboo"} {...others} />);
}

export default Component;
