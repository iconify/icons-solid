import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/m/mf29y2a-k.css';
import '../../css/c/c8f9g5btj.css';
import '../../css/g/gennuqb2o.css';
import '../../css/h/htxu21bvv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="mf29y2a-k"/><path class="c8f9g5btj wm-a"/><path class="gennuqb2o wm-k"/><path class="htxu21bvv wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:key-square-sketch"} {...others} />);
}

export default Component;
