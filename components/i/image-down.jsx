import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/r7w06xb7n.css';
import '../../css/m/m8qai_bfm.css';
import '../../css/c/cjeufchxw.css';
import '../../css/p/pdee7ql5a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="r7w06xb7n"/><path class="m8qai_bfm"/><path class="cjeufchxw"/><path class="pdee7ql5a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:image-down"} {...others} />);
}

export default Component;
