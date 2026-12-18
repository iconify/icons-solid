import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/o/olslx7bzy.css';
import '../../css/m/mzcrdq5lp.css';
import '../../css/k/ke_5obtnu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="olslx7bzy"/><path class="mzcrdq5lp"/><path class="ke_5obtnu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:thumbs-up-badge"} {...others} />);
}

export default Component;
