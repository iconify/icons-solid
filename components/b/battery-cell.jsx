import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r37myubyc.css';
import '../../css/s/s2doud65t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r37myubyc"/><line x1="7.5" x2="16.5" y1="9" y2="9"/><path class="s2doud65t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:battery-cell"} {...others} />);
}

export default Component;
