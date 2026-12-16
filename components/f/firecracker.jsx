import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/p/pbo278p9l.css';
import '../../css/n/nlg8zj4vo.css';
import '../../css/u/u4bpb0h5b.css';
import '../../css/e/evx7mcbxc.css';
import '../../css/v/vqjmhgbgi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="pbo278p9l"/><path class="nlg8zj4vo wm-shine"/><path class="u4bpb0h5b wm-k"/><path class="evx7mcbxc wm-a"/><path class="vqjmhgbgi wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:firecracker"} {...others} />);
}

export default Component;
