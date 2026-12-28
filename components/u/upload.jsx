import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m-2tsxb2u.css';
import '../../css/p/p7f7o_k_g.css';
import '../../css/q/qj2huhb-t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="m-2tsxb2u"/><path class="p7f7o_k_g"/><path class="qj2huhb-t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:upload"} {...others} />);
}

export default Component;
