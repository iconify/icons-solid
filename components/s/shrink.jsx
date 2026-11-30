import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/d4d-ibbsp.css';
import '../../css/d/dttt_pbuq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="d4d-ibbsp"/><path class="dttt_pbuq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shrink"} {...others} />);
}

export default Component;
