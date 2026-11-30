import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j6i799qid.css';
import '../../css/y/yisdr-bxs.css';
import '../../css/s/sblnj_rko.css';
import '../../css/v/v1uugz1ug.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="j6i799qid"/><path class="yisdr-bxs"/><path class="sblnj_rko"/><path class="v1uugz1ug"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:database-x"} {...others} />);
}

export default Component;
