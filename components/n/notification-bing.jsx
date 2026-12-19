import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/g/g0tu8r23r.css';
import '../../css/e/ennd66bbh.css';
import '../../css/s/soe324bta.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="g0tu8r23r"/><path class="ennd66bbh"/><path class="soe324bta"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:notification-bing"} {...others} />);
}

export default Component;
