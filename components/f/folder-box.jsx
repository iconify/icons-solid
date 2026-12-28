import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dqkskjbrf.css';
import '../../css/i/i6xrrkbvs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="dqkskjbrf"/><path class="i6xrrkbvs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:folder-box"} {...others} />);
}

export default Component;
