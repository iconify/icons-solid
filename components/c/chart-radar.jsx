import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/qk8basb2u.css';
import '../../css/y/y6ay-njsh.css';
import '../../css/d/d8wvj0oim.css';
import '../../css/n/nfan3tboo.css';
import '../../css/o/o1_88-b8p.css';
import '../../css/i/ihlsxhbem.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="qk8basb2u wm-shadow"/><path class="y6ay-njsh"/><path class="d8wvj0oim"/><path class="nfan3tboo"/><path class="o1_88-b8p"/><path class="ihlsxhbem"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:chart-radar"} {...others} />);
}

export default Component;
