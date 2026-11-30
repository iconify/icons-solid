import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o-xjwcbxi.css';
import '../../css/j/jdn4dfbjr.css';
import '../../css/k/kogktibpp.css';
import '../../css/i/is1e-ug5n.css';
import '../../css/m/mxk5rxb3z.css';
import '../../css/t/tuefr9bkx.css';
import '../../css/n/nrmcj5bmq.css';
import '../../css/c/cisce_ggv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="o-xjwcbxi"/><path class="jdn4dfbjr"/><path class="kogktibpp"/><path class="is1e-ug5n"/><path class="mxk5rxb3z"/><path class="tuefr9bkx"/><path class="nrmcj5bmq"/><path class="cisce_ggv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:letters-duotone"} {...others} />);
}

export default Component;
