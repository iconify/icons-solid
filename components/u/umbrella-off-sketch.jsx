import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/d/dlw0fnb4x.css';
import '../../css/b/b34z2aczo.css';
import '../../css/k/k4ti80b5n.css';
import '../../css/p/ph_ne0c4m.css';
import '../../css/r/r1bqctfnc.css';
import '../../css/s/si4a5hsux.css';
import '../../css/w/wsfnsw3kv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="dlw0fnb4x"/><path class="b34z2aczo wm-k"/><path class="k4ti80b5n wm-a"/><path class="ph_ne0c4m wm-s"/><path class="r1bqctfnc wm-k"/><path class="si4a5hsux wm-a"/><path class="wm-s wsfnsw3kv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:umbrella-off-sketch"} {...others} />);
}

export default Component;
