import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/m/mmik1bpmz.css';
import '../../css/w/wdz7i7bge.css';
import '../../css/f/fq6_n3b8y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="mmik1bpmz"/><path class="wdz7i7bge"/><path class="fq6_n3b8y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:mobile-ai"} {...others} />);
}

export default Component;
