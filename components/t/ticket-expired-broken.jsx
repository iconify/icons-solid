import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/aqmajtb-w.css';
import '../../css/m/minrlv4ho.css';
import '../../css/k/k01x3rcco.css';
import '../../css/b/b1bpc-bxf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="aqmajtb-w"/><path class="minrlv4ho"/><path class="k01x3rcco"/><path class="b1bpc-bxf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ticket-expired-broken"} {...others} />);
}

export default Component;
