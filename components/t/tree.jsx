import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/j/j7_rg-b0j.css';
import '../../css/y/y62ssqtgm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="j7_rg-b0j"/><path class="y62ssqtgm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:tree"} {...others} />);
}

export default Component;
