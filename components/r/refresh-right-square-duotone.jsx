import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/g-zm7bcuf.css';
import '../../css/s/snb27bu9n.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/b/bst6w97ll.css';
import '../../css/c/cnk5au-5h.css';
import '../../css/c/cm1xs3b3n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="g-zm7bcuf"/><path class="snb27bu9n"/></g><path class="g7faa2bnd"/><path class="bst6w97ll"/><path class="cnk5au-5h"/><path class="cm1xs3b3n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:refresh-right-square-duotone"} {...others} />);
}

export default Component;
