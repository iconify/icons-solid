import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j696g_zgg.css';
import '../../css/u/u45_4k2qc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="j696g_zgg"/><path class="u45_4k2qc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pyramid"} {...others} />);
}

export default Component;
