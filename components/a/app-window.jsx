import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/d/dpndwwtgs.css';
import '../../css/a/a0ksssz5q.css';
import '../../css/z/zt4h-cbjt.css';
import '../../css/u/unsme-msm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="dpndwwtgs"/><path class="a0ksssz5q wm-shine"/><path class="wm-k zt4h-cbjt"/><path class="unsme-msm wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:app-window"} {...others} />);
}

export default Component;
