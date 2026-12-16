import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/h/h2li_wb4d.css';
import '../../css/b/bsjr20bqw.css';
import '../../css/s/s_j05ritg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="h2li_wb4d"/><path class="bsjr20bqw"/><path class="s_j05ritg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:snowboard"} {...others} />);
}

export default Component;
