import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zgznnvbya.css';
import '../../css/s/s220l5byd.css';
import '../../css/j/j1hul1byp.css';
import '../../css/f/fpz_tv12f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zgznnvbya"/><path class="s220l5byd"/><path class="j1hul1byp"/><path class="fpz_tv12f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cloud-drizzle"} {...others} />);
}

export default Component;
