import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/ving4jb2t.css';
import '../../css/o/ouzajbbka.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ving4jb2t"/><path class="ouzajbbka"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:arrow-up-down"} {...others} />);
}

export default Component;
