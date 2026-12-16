import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/k/k9wznd3as.css';
import '../../css/c/cvimgbbzz.css';
import '../../css/o/oj5cqjqps.css';
import '../../css/q/qjuzr0bwg.css';
import '../../css/h/h2k70yp9k.css';
import '../../css/u/ukmpogb9g.css';
import '../../css/w/waef9o_-h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="k9wznd3as"/><path class="cvimgbbzz"/><path class="oj5cqjqps wm-shine"/><path class="qjuzr0bwg wm-k"/><path class="h2k70yp9k wm-a"/><path class="ukmpogb9g"/><path class="waef9o_-h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:volcano"} {...others} />);
}

export default Component;
