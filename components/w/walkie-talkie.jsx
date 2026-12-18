import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xtsit4brn.css';
import '../../css/n/nk2j5jygn.css';
import '../../css/c/c48ahdn6d.css';
import '../../css/u/uhmcihi5l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xtsit4brn"/><path class="nk2j5jygn"/><path class="c48ahdn6d"/><path class="uhmcihi5l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:walkie-talkie"} {...others} />);
}

export default Component;
