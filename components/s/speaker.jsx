import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/e/e44et5blo.css';
import '../../css/s/s2psbgb8w.css';
import '../../css/k/kqss-gjzt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="e44et5blo"/><path class="s2psbgb8w"/><path class="kqss-gjzt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:speaker"} {...others} />);
}

export default Component;
