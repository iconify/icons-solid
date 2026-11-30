import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b_vr8ubug.css';
import '../../css/y/yz5c2ybqg.css';
import '../../css/i/imlzuyb1o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="b_vr8ubug"/><path class="yz5c2ybqg"/><path class="imlzuyb1o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:folder-archive"} {...others} />);
}

export default Component;
