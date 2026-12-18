import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w3tc37bgu.css';
import '../../css/b/bb1ze167d.css';
import '../../css/b/bw83qju3c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="w3tc37bgu"/><path class="bb1ze167d"/><path class="bw83qju3c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:fold-vertical"} {...others} />);
}

export default Component;
