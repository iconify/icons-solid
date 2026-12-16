import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/g/gnagm6qlj.css';
import '../../css/k/kelokehvw.css';
import '../../css/f/fv6kukroi.css';
import '../../css/e/euj49csjz.css';
import '../../css/q/qxgb9bbvh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="gnagm6qlj wm-k"/><path class="kelokehvw wm-a"/><path class="fv6kukroi wm-shadow"/><path class="euj49csjz wm-k"/><path class="qxgb9bbvh wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cassette-tape-engrave"} {...others} />);
}

export default Component;
