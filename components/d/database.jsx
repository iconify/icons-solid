import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wz5b7xbug.css';
import '../../css/s/s-xpyac_b.css';
import '../../css/l/l3nu0jxqr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wz5b7xbug"/><path class="s-xpyac_b"/><path class="l3nu0jxqr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:database"} {...others} />);
}

export default Component;
