import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/adxgm-s6k.css';
import '../../css/i/igwomaclk.css';
import '../../css/p/pqwuq2b_j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="adxgm-s6k"/><path class="igwomaclk"/><path class="pqwuq2b_j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:beer"} {...others} />);
}

export default Component;
