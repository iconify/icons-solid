import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mxbpowiqf.css';
import '../../css/r/rpk3i-byh.css';
import '../../css/j/jj9e1vb3a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="mxbpowiqf"/><path class="rpk3i-byh"/><path class="jj9e1vb3a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:code"} {...others} />);
}

export default Component;
