import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/r/ry5bw-w0k.css';
import '../../css/t/tlgubbcfe.css';
import '../../css/u/ucsrq0b4j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="ry5bw-w0k"/><path class="tlgubbcfe"/><path class="ucsrq0b4j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:file-symlink"} {...others} />);
}

export default Component;
