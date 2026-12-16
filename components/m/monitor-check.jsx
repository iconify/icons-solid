import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/w/wc_n57jgv.css';
import '../../css/o/obfo882lw.css';
import '../../css/r/rut-w2beq.css';
import '../../css/k/kttgb7bkk.css';
import '../../css/m/m-eab4syx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wc_n57jgv wm-shadow"/><path class="obfo882lw wm-shadow"/><path class="rut-w2beq"/><path class="kttgb7bkk"/><path class="m-eab4syx wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:monitor-check"} {...others} />);
}

export default Component;
