import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/g7ukumb7m.css';
import '../../css/e/e9w2u7sbu.css';
import '../../css/p/pmh6jfbck.css';
import '../../css/b/brx_0sbfz.css';
import '../../css/m/mvjwa4b3g.css';
import '../../css/n/n1e0cvuly.css';
import '../../css/z/zsmiacb-k.css';
import '../../css/k/kav1pquvz.css';
import '../../css/d/dqwq0j2qj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="g7ukumb7m wm-shadow"/><path class="e9w2u7sbu wm-s"/><path class="pmh6jfbck wm-shadow"/><path class="brx_0sbfz"/><path class="mvjwa4b3g"/><path class="n1e0cvuly"/><path class="wm-s zsmiacb-k"/><path class="kav1pquvz wm-s"/><path class="dqwq0j2qj wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:teapot"} {...others} />);
}

export default Component;
