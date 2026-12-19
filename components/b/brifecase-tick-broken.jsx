import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i6f4-9pph.css';
import '../../css/q/qz-yftinl.css';
import '../../css/g/g32-_bcuj.css';
import '../../css/u/uguj2pb7a.css';
import '../../css/z/zaafh0qaj.css';
import '../../css/k/ku1wz5noi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i6f4-9pph"/><path class="qz-yftinl"/><path class="g32-_bcuj"/><path class="uguj2pb7a"/><path class="zaafh0qaj"/><path class="ku1wz5noi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brifecase-tick-broken"} {...others} />);
}

export default Component;
