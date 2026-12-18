import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/ozc33ysed.css';
import '../../css/s/spiv-d6tk.css';
import '../../css/y/yjrmktboi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ozc33ysed"/><path class="spiv-d6tk"/><path class="yjrmktboi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:ev-charger-check"} {...others} />);
}

export default Component;
