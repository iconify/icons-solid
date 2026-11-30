import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f6gmqybih.css';
import '../../css/r/raug5lbyg.css';
import '../../css/i/it6wu4bhs.css';
import '../../css/h/hl5nfm4hk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="f6gmqybih"/><path class="raug5lbyg"/><path class="it6wu4bhs"/><path class="hl5nfm4hk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:git-branch"} {...others} />);
}

export default Component;
