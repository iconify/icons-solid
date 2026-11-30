import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gq32h_buu.css';
import '../../css/y/yisdr-bxs.css';
import '../../css/i/iw52ge1hx.css';
import '../../css/x/xo2t0-a6w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="gq32h_buu"/><path class="yisdr-bxs"/><path class="iw52ge1hx"/><path class="xo2t0-a6w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:database-minus"} {...others} />);
}

export default Component;
