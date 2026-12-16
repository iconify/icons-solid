import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/qvfzlj5vu.css';
import '../../css/p/ptn3e_bei.css';
import '../../css/i/ijm-vsb7y.css';
import '../../css/h/h29jg0b8b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="qvfzlj5vu wm-shadow"/><path class="ptn3e_bei wm-shadow"/><path class="ijm-vsb7y"/><path class="h29jg0b8b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:arrow-big-right"} {...others} />);
}

export default Component;
