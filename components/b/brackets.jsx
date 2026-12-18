import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pfi6c088l.css';
import '../../css/i/ixw6mxbtv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="pfi6c088l"/><path class="ixw6mxbtv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:brackets"} {...others} />);
}

export default Component;
