import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/e3bgwy-xz.css';
import '../../css/f/fz7g5p10n.css';
import '../../css/x/xp_solbzn.css';
import '../../css/w/wlkvu8bcn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="e3bgwy-xz"/><path class="fz7g5p10n"/><path class="xp_solbzn"/><path class="wlkvu8bcn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:passkey"} {...others} />);
}

export default Component;
