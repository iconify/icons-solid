import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/c/cdursmfte.css';
import '../../css/x/xyersqz7s.css';
import '../../css/k/kep7g1bxv.css';
import '../../css/t/tpoqxpbxy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="cdursmfte"/><path class="wm-shine xyersqz7s"/><path class="kep7g1bxv wm-k"/><path class="tpoqxpbxy wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:lungs"} {...others} />);
}

export default Component;
