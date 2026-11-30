import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rkoo7ifdl.css';
import '../../css/p/pg48ylb9x.css';
import '../../css/w/w9tv4db4b.css';
import '../../css/i/i13zg6b-d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="rkoo7ifdl"/><path class="pg48ylb9x"/><path class="w9tv4db4b"/><path class="i13zg6b-d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:blend-filled"} {...others} />);
}

export default Component;
