import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/khz2fmbmi.css';
import '../../css/a/al3qeplbw.css';
import '../../css/c/cpu_9fagx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="khz2fmbmi"/><path class="al3qeplbw"/><path class="cpu_9fagx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:blocks"} {...others} />);
}

export default Component;
