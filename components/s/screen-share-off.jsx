import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z3rz3ob-h.css';
import '../../css/x/xtfbkkbsq.css';
import '../../css/b/b2r9re9kj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="z3rz3ob-h"/><path class="xtfbkkbsq"/><path class="b2r9re9kj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:screen-share-off"} {...others} />);
}

export default Component;
