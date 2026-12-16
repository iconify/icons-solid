import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f4cbm8b-g.css';
import '../../css/h/h4gaf7y5e.css';
import '../../css/z/znpg50lyy.css';
import '../../css/p/pvxws6bej.css';
import '../../css/f/ftrovsfos.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="f4cbm8b-g"/><path class="h4gaf7y5e wm-a"/><circle class="wm-s znpg50lyy"/><circle class="pvxws6bej wm-s"/><circle class="ftrovsfos wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:gulal"} {...others} />);
}

export default Component;
