import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/e/eh-7p3skq.css';
import '../../css/q/qggctbcow.css';
import '../../css/n/n_4oesbbr.css';
import '../../css/a/ajfkgab6x.css';
import '../../css/r/r-upnebdn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="eh-7p3skq"/><path class="qggctbcow"/><path class="n_4oesbbr"/><path class="ajfkgab6x"/><path class="r-upnebdn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:scan"} {...others} />);
}

export default Component;
