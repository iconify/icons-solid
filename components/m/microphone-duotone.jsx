import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/j/jhk6ymbim.css';
import '../../css/z/zv0zmwbgo.css';
import '../../css/j/jx4my9g3j.css';
import '../../css/n/nijjrfpcs.css';
import '../../css/a/ai2jz-ace.css';
import '../../css/a/ai96a9brp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="jhk6ymbim"/><path class="zv0zmwbgo"/></g><path class="jx4my9g3j"/><path class="nijjrfpcs"/><path class="ai2jz-ace"/><path class="ai96a9brp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:microphone-duotone"} {...others} />);
}

export default Component;
