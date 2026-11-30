import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s4wxy8buh.css';
import '../../css/s/s9bo3f1fw.css';
import '../../css/q/q3srlnbfr.css';
import '../../css/m/m6bwtccfj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="s4wxy8buh"/><path class="s9bo3f1fw"/><path class="q3srlnbfr"/><path class="m6bwtccfj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:lamp-ceiling-filled"} {...others} />);
}

export default Component;
