import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p6-6dbj6l.css';
import '../../css/i/ieryh439x.css';
import '../../css/k/kmo4hkd3n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p6-6dbj6l"/><path class="p6-6dbj6l"/><path class="ieryh439x"/><path class="kmo4hkd3n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:wave"} {...others} />);
}

export default Component;
