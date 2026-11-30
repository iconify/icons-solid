import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y7z0cwbcm.css';
import '../../css/n/n5w_dnuex.css';
import '../../css/w/w9mwvcc6o.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="y7z0cwbcm"/><path class="n5w_dnuex"/><path class="w9mwvcc6o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:screen-share"} {...others} />);
}

export default Component;
