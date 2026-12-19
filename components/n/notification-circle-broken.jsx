import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c0sa_1byi.css';
import '../../css/q/qt2dneb-h.css';
import '../../css/v/vyfji4bej.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c0sa_1byi"/><path class="qt2dneb-h"/><path class="vyfji4bej"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:notification-circle-broken"} {...others} />);
}

export default Component;
