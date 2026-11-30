import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/eky_rhbml.css';
import '../../css/y/ymr3e4byx.css';
import '../../css/k/kgay72b9k.css';
import '../../css/q/qv2acac0n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="eky_rhbml"/><path class="ymr3e4byx"/><path class="kgay72b9k"/><path class="qv2acac0n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:traffic-light"} {...others} />);
}

export default Component;
