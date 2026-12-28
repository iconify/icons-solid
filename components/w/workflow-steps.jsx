import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w1q0mq68p.css';
import '../../css/s/se4j2stqw.css';
import '../../css/d/d2-_wbaks.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="w1q0mq68p"/><path class="se4j2stqw"/><path class="d2-_wbaks"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:workflow-steps"} {...others} />);
}

export default Component;
