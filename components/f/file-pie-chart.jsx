import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nvg121b4e.css';
import '../../css/p/p6j85-bwr.css';
import '../../css/o/ohqx3u9da.css';
import '../../css/i/irzk-_5-k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="nvg121b4e"/><path class="p6j85-bwr"/><path class="ohqx3u9da"/><path class="irzk-_5-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:file-pie-chart"} {...others} />);
}

export default Component;
