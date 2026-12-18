import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/f/fte57n9-g.css';
import '../../css/c/cq9mz-bks.css';
import '../../css/a/adibz1bay.css';
import '../../css/l/l2rmvtq0c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="fte57n9-g"/><path class="cq9mz-bks"/><path class="adibz1bay"/><path class="l2rmvtq0c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:emoji-shocked"} {...others} />);
}

export default Component;
