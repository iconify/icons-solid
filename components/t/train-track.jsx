import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/klfut613k.css';
import '../../css/v/v5rzo7bnr.css';
import '../../css/e/eeui7s4en.css';
import '../../css/m/m53a-8v-w.css';
import '../../css/i/i00rw8f5h.css';
import '../../css/w/wp-jv374c.css';
import '../../css/q/q3e76ipot.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="klfut613k"/><path class="v5rzo7bnr"/><path class="eeui7s4en"/><path class="m53a-8v-w"/><path class="i00rw8f5h"/><path class="wp-jv374c"/><path class="q3e76ipot"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:train-track"} {...others} />);
}

export default Component;
