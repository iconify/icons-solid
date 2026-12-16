import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/exwrc0-ch.css';
import '../../css/e/ewpuwjk5s.css';
import '../../css/w/wzsvadbpl.css';
import '../../css/t/t0bq92s7b.css';
import '../../css/l/l8e-jgutd.css';
import '../../css/c/ch08ltbry.css';
import '../../css/w/wfk5ufybb.css';
import '../../css/q/qrrrxfb4t.css';
import '../../css/g/g6-di8bsw.css';
import '../../css/s/snvpo47uo.css';
import '../../css/u/u6ni80eft.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="exwrc0-ch"><path class="ewpuwjk5s wm-shadow"/><path class="wm-shadow wzsvadbpl"/><path class="t0bq92s7b wm-a"/><path class="l8e-jgutd wm-a"/><path class="ch08ltbry wm-a"/><path class="wfk5ufybb wm-shadow"/><path class="qrrrxfb4t wm-k"/><path class="g6-di8bsw wm-a"/><path class="snvpo47uo wm-a"/><path class="u6ni80eft wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:edit"} {...others} />);
}

export default Component;
