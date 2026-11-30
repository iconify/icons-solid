import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x91f7rbcd.css';
import '../../css/k/k2q51-kli.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="x91f7rbcd"/><path class="k2q51-kli"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:jump-rope"} {...others} />);
}

export default Component;
