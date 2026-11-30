import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/i3c0h8bmg.css';
import '../../css/w/wvf4-tfgl.css';
import '../../css/q/q8mp2lvou.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="i3c0h8bmg"/><path class="wvf4-tfgl"/><path class="q8mp2lvou"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:construction"} {...others} />);
}

export default Component;
