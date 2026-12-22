import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/m/mazo8rbqj.css';
import '../../css/p/pvjyn136m.css';
import '../../css/h/hb-bi8b2z.css';
import '../../css/q/qbd-ab14i.css';
import '../../css/o/ob5-5f2es.css';
import '../../css/m/mmv-hcb3d.css';
import '../../css/u/ugsehmb4r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="mazo8rbqj"/><path class="pvjyn136m"/><path class="hb-bi8b2z"/><path class="qbd-ab14i"/><path class="ob5-5f2es"/><path class="mmv-hcb3d"/><path class="ugsehmb4r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:handshake"} {...others} />);
}

export default Component;
