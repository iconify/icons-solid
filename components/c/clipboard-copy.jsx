import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/ripibxvyc.css';
import '../../css/b/box8bhbio.css';
import '../../css/t/tb07h4yfg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ripibxvyc"/><path class="box8bhbio"/><path class="tb07h4yfg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:clipboard-copy"} {...others} />);
}

export default Component;
