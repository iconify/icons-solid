import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w0x62nopr.css';
import '../../css/z/zj875dzzt.css';
import '../../css/g/gv2mnz4ky.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="w0x62nopr"/><path class="zj875dzzt"/><path class="gv2mnz4ky"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:rainbow"} {...others} />);
}

export default Component;
