import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t3mbt0b1z.css';
import '../../css/s/sfwmobg1z.css';
import '../../css/n/nc72ohbfs.css';
import '../../css/q/qa3hdrnnq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="t3mbt0b1z"/><path class="sfwmobg1z"/><path class="nc72ohbfs"/><path class="qa3hdrnnq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:okb-okb-outline"} {...others} />);
}

export default Component;
