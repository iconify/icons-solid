import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vj5d4g0nl.css';
import '../../css/z/zjdpi9_uh.css';
import '../../css/n/nn74qacmw.css';
import '../../css/t/t7qb-39rw.css';
import '../../css/i/i28da2bqr.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="vj5d4g0nl"/><path class="zjdpi9_uh"/><path class="nn74qacmw"/><path class="t7qb-39rw"/><path class="i28da2bqr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:gstreamer-wordmark"} {...others} />);
}

export default Component;
