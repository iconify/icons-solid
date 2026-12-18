import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t9t52_bft.css';
import '../../css/z/z393uyv3u.css';
import '../../css/l/lzbnhdcpb.css';
import '../../css/x/xe6ytgb0i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="t9t52_bft"/><path class="z393uyv3u"/><path class="lzbnhdcpb"/><path class="xe6ytgb0i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:book-open-text"} {...others} />);
}

export default Component;
