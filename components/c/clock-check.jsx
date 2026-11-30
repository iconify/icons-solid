import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k503qxfxy.css';
import '../../css/a/ad03o1t6o.css';
import '../../css/j/j8ivzdbyv.css';
import '../../css/y/yjrmktboi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="k503qxfxy"/><path class="ad03o1t6o"/><path class="j8ivzdbyv"/><path class="yjrmktboi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:clock-check"} {...others} />);
}

export default Component;
