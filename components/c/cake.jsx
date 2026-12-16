import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/i/iqyfnccjz.css';
import '../../css/p/pzufq0cki.css';
import '../../css/s/sd5hq1bbu.css';
import '../../css/x/x64uklb0r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="iqyfnccjz"/><path class="pzufq0cki wm-shine"/><path class="sd5hq1bbu wm-k"/><path class="wm-a x64uklb0r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:cake"} {...others} />);
}

export default Component;
