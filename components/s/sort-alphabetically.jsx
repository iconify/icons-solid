import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jlb67d2ix.css';
import '../../css/i/i5v78bbas.css';
import '../../css/h/hoshcy_3r.css';
import '../../css/g/ghdwo-srg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jlb67d2ix"/><path class="i5v78bbas"/><path class="hoshcy_3r"/><path class="ghdwo-srg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:sort-alphabetically"} {...others} />);
}

export default Component;
