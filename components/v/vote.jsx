import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t71qcwnvl.css';
import '../../css/r/r3af1abja.css';
import '../../css/z/z-n2iuban.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="t71qcwnvl"/><path class="r3af1abja"/><path class="z-n2iuban"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:vote"} {...others} />);
}

export default Component;
