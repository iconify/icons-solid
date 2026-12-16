import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/ujez7nbam.css';
import '../../css/b/brbundbdm.css';
import '../../css/i/is63x-bjx.css';
import '../../css/m/mx-c9klpe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="ujez7nbam"/><path class="brbundbdm wm-k"/><path class="is63x-bjx wm-k"/><path class="mx-c9klpe wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:piano-sketch"} {...others} />);
}

export default Component;
