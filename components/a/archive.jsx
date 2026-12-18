import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/j/jq_be-nyv.css';
import '../../css/a/a13t7rbog.css';
import '../../css/c/ccbx5ftmg.css';
import '../../css/p/pc_8x9c4z.css';
import '../../css/u/utpqh1l4b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="jq_be-nyv"/><path class="a13t7rbog"/><path class="ccbx5ftmg"/><path class="pc_8x9c4z"/><path class="utpqh1l4b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:archive"} {...others} />);
}

export default Component;
