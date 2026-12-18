import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wqbtornyx.css';
import '../../css/o/ojt-7tisw.css';
import '../../css/j/j0rikc5zl.css';
import '../../css/s/sagigub0x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wqbtornyx"/><path class="ojt-7tisw"/><path class="j0rikc5zl"/><path class="sagigub0x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cherry"} {...others} />);
}

export default Component;
