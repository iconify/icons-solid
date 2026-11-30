import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lxqdbpbzn.css';
import '../../css/b/bvd1wg0nb.css';
import '../../css/x/xboyhpbsz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="lxqdbpbzn"/><path class="bvd1wg0nb"/><path class="xboyhpbsz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:align-horizontal-justify-center"} {...others} />);
}

export default Component;
