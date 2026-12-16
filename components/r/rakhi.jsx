import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/exwrc0-ch.css';
import '../../css/d/dm55l3h1c.css';
import '../../css/y/yvd1qmeqz.css';
import '../../css/i/i1bjlccbz.css';
import '../../css/b/b4xa35bvu.css';
import '../../css/o/os-bb3bgl.css';
import '../../css/q/qjalb0b3c.css';
import '../../css/m/mz1o22b7x.css';
import '../../css/z/z1hp50ucw.css';
import '../../css/j/j4lsdsbrg.css';
import '../../css/i/iiqq1jtit.css';
import '../../css/c/c49j3jbjx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="exwrc0-ch"><path class="dm55l3h1c wm-shadow"/><path class="wm-shadow yvd1qmeqz"/><circle class="i1bjlccbz wm-shadow"/><circle class="b4xa35bvu wm-shadow"/><path class="os-bb3bgl wm-shadow"/><circle class="qjalb0b3c wm-shadow"/><path class="mz1o22b7x wm-k"/><path class="wm-k z1hp50ucw"/><path class="j4lsdsbrg wm-k"/><circle class="iiqq1jtit wm-k"/><circle class="c49j3jbjx wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:rakhi"} {...others} />);
}

export default Component;
