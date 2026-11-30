import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r073mzshw.css';
import '../../css/b/bnawdgbjm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="r073mzshw"/><path class="bnawdgbjm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chevrons-right-left"} {...others} />);
}

export default Component;
