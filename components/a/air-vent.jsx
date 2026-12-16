import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/exwrc0-ch.css';
import '../../css/x/xf2v9ff_m.css';
import '../../css/n/nov72uoua.css';
import '../../css/r/roipyve_e.css';
import '../../css/q/qw-x1bb1r.css';
import '../../css/d/d82c-d8ab.css';
import '../../css/q/qhk4i-gun.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="exwrc0-ch"><path class="wm-shadow xf2v9ff_m"/><path class="nov72uoua wm-shadow"/><path class="roipyve_e wm-shadow"/><path class="qw-x1bb1r wm-k"/><path class="d82c-d8ab wm-k"/><path class="qhk4i-gun wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:air-vent"} {...others} />);
}

export default Component;
