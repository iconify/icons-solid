import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bz9f0wbqr.css';
import '../../css/l/l1aoqzbuu.css';
import '../../css/c/c-3d5xq3y.css';
import '../../css/i/i5__w6wlv.css';
import '../../css/y/yycvoc29q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="bz9f0wbqr"/><path class="l1aoqzbuu"/><path class="c-3d5xq3y"/><path class="i5__w6wlv"/><path class="yycvoc29q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:butterfly"} {...others} />);
}

export default Component;
