import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qnjpt22pw.css';
import '../../css/n/nuu1m4b8s.css';
import '../../css/r/rh1_y0bjr.css';
import '../../css/w/wpygmdbwr.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="qnjpt22pw"/><path class="nuu1m4b8s"/><path class="rh1_y0bjr"/><path class="wpygmdbwr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:trivy-light"} {...others} />);
}

export default Component;
