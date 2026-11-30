import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hz5w31bpw.css';
import '../../css/a/amczjc0-c.css';
import '../../css/q/qnpe22b1p.css';
import '../../css/f/ffu012bca.css';
import '../../css/q/qzdkk-bbh.css';
import '../../css/b/b7zechb9c.css';
import '../../css/s/sit3cib7n.css';
import '../../css/r/rssxctvls.css';
import '../../css/p/pw4rduidw.css';
import '../../css/r/rp67m8bno.css';
import '../../css/r/rwb_1ccku.css';
import '../../css/d/du4r2i7dk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="hz5w31bpw"/><path class="amczjc0-c"/><path class="qnpe22b1p"/><path class="ffu012bca"/><path class="qzdkk-bbh"/><path class="b7zechb9c"/><path class="sit3cib7n"/><path class="rssxctvls"/><path class="pw4rduidw"/><path class="rp67m8bno"/><path class="rwb_1ccku"/><path class="du4r2i7dk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:snowflake"} {...others} />);
}

export default Component;
