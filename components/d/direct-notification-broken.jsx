import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fvfuc-jrm.css';
import '../../css/n/n5eo2vr_s.css';
import '../../css/u/uhl7xgb6w.css';
import '../../css/x/xdezu8b6x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fvfuc-jrm"/><path class="n5eo2vr_s"/><path class="uhl7xgb6w"/><path class="xdezu8b6x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:direct-notification-broken"} {...others} />);
}

export default Component;
