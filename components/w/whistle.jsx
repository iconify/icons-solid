import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/to2rin84n.css';
import '../../css/i/ialc_0yip.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="to2rin84n"/><path class="ialc_0yip"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:whistle"} {...others} />);
}

export default Component;
