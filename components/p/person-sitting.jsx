import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i5w5_wh3n.css';
import '../../css/x/x0tmhr--o.css';
import '../../css/f/flawfmv8e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="i5w5_wh3n"/><path class="x0tmhr--o"/><path class="flawfmv8e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:person-sitting"} {...others} />);
}

export default Component;
