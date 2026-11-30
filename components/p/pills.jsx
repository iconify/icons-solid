import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jzu7tmamo.css';
import '../../css/y/yw68jlb2x.css';
import '../../css/y/ycghq353l.css';
import '../../css/c/cinz4-17w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jzu7tmamo"/><path class="yw68jlb2x"/><path class="ycghq353l"/><path class="cinz4-17w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pills"} {...others} />);
}

export default Component;
