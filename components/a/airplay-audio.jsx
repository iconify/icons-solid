import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/ldb6oxbqi.css';
import '../../css/r/rhb7_uoxt.css';
import '../../css/x/x8pnzc1_v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ldb6oxbqi"/><path class="rhb7_uoxt"/><path class="x8pnzc1_v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:airplay-audio"} {...others} />);
}

export default Component;
