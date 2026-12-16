import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/y-n35-gby.css';
import '../../css/m/muc_h28_z.css';
import '../../css/u/u-37sc8wv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="wm-a y-n35-gby"/><path class="muc_h28_z wm-k"/><path class="u-37sc8wv wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:chart-waterfall-sketch"} {...others} />);
}

export default Component;
