import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k-to67b-m.css';
import '../../css/r/rnnqt6_3w.css';
import '../../css/d/d0z-qtb4e.css';
import '../../css/m/m7ztswb3m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="k-to67b-m"/><path class="rnnqt6_3w"/><path class="d0z-qtb4e"/><path class="m7ztswb3m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bed-double"} {...others} />);
}

export default Component;
