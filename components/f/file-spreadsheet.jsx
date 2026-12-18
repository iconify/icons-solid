import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nvg121b4e.css';
import '../../css/z/z29y4yt5m.css';
import '../../css/q/qeydr2wng.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="nvg121b4e"/><path class="z29y4yt5m"/><path class="qeydr2wng"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:file-spreadsheet"} {...others} />);
}

export default Component;
