import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uxq046b1a.css';
import '../../css/h/h3j7ihgrv.css';
import '../../css/m/monk9kbou.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="uxq046b1a"/><path class="h3j7ihgrv"/><path class="monk9kbou"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:face-mask"} {...others} />);
}

export default Component;
