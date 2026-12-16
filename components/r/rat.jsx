import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/m/mu0ta6h3c.css';
import '../../css/c/c-e1brgqe.css';
import '../../css/f/fk8lkhpct.css';
import '../../css/l/lzauspxzu.css';
import '../../css/y/y4t6202ci.css';
import '../../css/y/y7vaxhm4t.css';
import '../../css/g/g2re3t80u.css';
import '../../css/n/nkccafb3b.css';
import '../../css/k/ksn192bqp.css';
import '../../css/y/y2gb6rdoy.css';
import '../../css/a/a72khmbvl.css';
import '../../css/i/i69ipdb7p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="mu0ta6h3c"/><path class="c-e1brgqe"/><path class="fk8lkhpct"/><path class="lzauspxzu"/><path class="y4t6202ci"/><path class="wm-shine y7vaxhm4t"/><path class="g2re3t80u wm-k"/><path class="nkccafb3b wm-k"/><path class="ksn192bqp"/><path class="y2gb6rdoy"/><path class="a72khmbvl"/><path class="i69ipdb7p wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:rat"} {...others} />);
}

export default Component;
