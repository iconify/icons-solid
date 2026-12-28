import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hs5-tp03k.css';
import '../../css/v/vmg8vd3xy.css';
import '../../css/x/xp--dkg_w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="hs5-tp03k"/><path class="vmg8vd3xy"/><path class="xp--dkg_w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mouse-wired"} {...others} />);
}

export default Component;
