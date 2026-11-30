import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j34je13xw.css';
import '../../css/e/emz_wbu8z.css';
import '../../css/q/qf7tbcbyb.css';
import '../../css/c/cz-6xlbfk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="j34je13xw"/><path class="emz_wbu8z"/><path class="qf7tbcbyb"/><path class="cz-6xlbfk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:container"} {...others} />);
}

export default Component;
