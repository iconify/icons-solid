import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sju4clbnm.css';
import '../../css/k/kh_2xfbhv.css';
import '../../css/m/m4mm3ob_d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="sju4clbnm"/><path class="kh_2xfbhv"/><path class="m4mm3ob_d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pi"} {...others} />);
}

export default Component;
