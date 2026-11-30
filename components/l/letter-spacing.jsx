import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fikk_mbrh.css';
import '../../css/j/j82-gyk6v.css';
import '../../css/x/x86pcxzfu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="fikk_mbrh"/><path class="j82-gyk6v"/><path class="x86pcxzfu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:letter-spacing"} {...others} />);
}

export default Component;
