import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/s41ygmbfn.css';
import '../../css/b/bnau3sywo.css';
import '../../css/f/fp5x8k6hw.css';
import '../../css/l/lo0lrpavt.css';
import '../../css/e/eh0i4ibdi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="s41ygmbfn"/><path class="bnau3sywo"/><path class="fp5x8k6hw"/><path class="lo0lrpavt"/><path class="eh0i4ibdi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:list-view"} {...others} />);
}

export default Component;
