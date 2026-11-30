import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/ckpy8sbhs.css';
import '../../css/q/qz1_-s3th.css';
import '../../css/l/llayhgbub.css';
import '../../css/o/oc2dlob4m.css';
import '../../css/x/xdy5t84qx.css';
import '../../css/m/m2vp5zbds.css';
import '../../css/t/tn_pz600r.css';
import '../../css/z/ztp2y71qy.css';
import '../../css/h/hf617yxtt.css';
import '../../css/h/hj3tvme5p.css';
import '../../css/z/zypd6obgf.css';
import '../../css/c/cl4g72wih.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ckpy8sbhs"/><path class="qz1_-s3th"/><path class="llayhgbub"/><path class="oc2dlob4m"/><path class="xdy5t84qx"/><path class="m2vp5zbds"/><path class="tn_pz600r"/><path class="ztp2y71qy"/><path class="hf617yxtt"/><path class="hj3tvme5p"/><path class="zypd6obgf"/><path class="cl4g72wih"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:flip-vertical-duotone"} {...others} />);
}

export default Component;
