import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c8yhkebxx.css';
import '../../css/y/y_l275b7z.css';
import '../../css/k/kcdr9xbsb.css';
import '../../css/k/k20w11bco.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="c8yhkebxx"/><path class="y_l275b7z"/><path class="kcdr9xbsb"/><path class="k20w11bco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:history"} {...others} />);
}

export default Component;
