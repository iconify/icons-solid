import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/l/l-160pqjr.css';
import '../../css/b/bsk31zz7y.css';
import '../../css/w/wq-afwbur.css';
import '../../css/k/k10tpofks.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="l-160pqjr"/><path class="bsk31zz7y wm-shine"/><path class="wm-k wq-afwbur"/><path class="k10tpofks wm-a"/><path class="rh9qoibkn wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:watch"} {...others} />);
}

export default Component;
