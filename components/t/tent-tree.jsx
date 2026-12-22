import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/i/is072lbzg.css';
import '../../css/l/l7oi3fsij.css';
import '../../css/k/kd7fjcc2i.css';
import '../../css/a/af48ployn.css';
import '../../css/i/i3guvob3z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="is072lbzg"/><path class="l7oi3fsij"/><path class="kd7fjcc2i"/><path class="af48ployn"/><path class="i3guvob3z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:tent-tree"} {...others} />);
}

export default Component;
