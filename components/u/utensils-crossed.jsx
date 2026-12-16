import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/e/exmqpbbns.css';
import '../../css/n/n8_tevqzc.css';
import '../../css/a/aijpejo_v.css';
import '../../css/b/bddmisbia.css';
import '../../css/e/eakq9h2ub.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="exmqpbbns"/><path class="n8_tevqzc wm-shine"/><path class="aijpejo_v wm-k"/><path class="bddmisbia wm-a"/><path class="eakq9h2ub wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:utensils-crossed"} {...others} />);
}

export default Component;
