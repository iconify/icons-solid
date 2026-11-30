import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u-7eeqz4h.css';
import '../../css/y/y0vclzc5j.css';
import '../../css/t/tfksk9byl.css';
import '../../css/y/ylmt8mbdq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="u-7eeqz4h"/><path class="y0vclzc5j"/><path class="tfksk9byl"/><path class="ylmt8mbdq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:scroll"} {...others} />);
}

export default Component;
