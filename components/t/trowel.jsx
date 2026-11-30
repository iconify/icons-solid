import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ec9ev432j.css';
import '../../css/p/pnfvujbnk.css';
import '../../css/c/c-uc49qcd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ec9ev432j"/><path class="pnfvujbnk"/><path class="c-uc49qcd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:trowel"} {...others} />);
}

export default Component;
