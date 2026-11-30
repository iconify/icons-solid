import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bqz12r6th.css';
import '../../css/r/r18c5jbol.css';
import '../../css/h/hz5w31bpw.css';
import '../../css/a/amczjc0-c.css';
import '../../css/t/t5v1ex5yg.css';
import '../../css/s/sit3cib7n.css';
import '../../css/r/rp67m8bno.css';
import '../../css/r/rwb_1ccku.css';
import '../../css/e/egklvac9r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="bqz12r6th"/><path class="r18c5jbol"/><path class="hz5w31bpw"/><path class="amczjc0-c"/><path class="t5v1ex5yg"/><path class="sit3cib7n"/><path class="rp67m8bno"/><path class="rwb_1ccku"/><path class="egklvac9r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:thermometer-cold-filled"} {...others} />);
}

export default Component;
