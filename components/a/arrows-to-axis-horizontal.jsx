import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lxqdbpbzn.css';
import '../../css/y/yz4gf_bzm.css';
import '../../css/t/t4h5crlxs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="lxqdbpbzn"/><path class="yz4gf_bzm"/><path class="t4h5crlxs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:arrows-to-axis-horizontal"} {...others} />);
}

export default Component;
