import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r-fjgeqmm.css';
import '../../css/l/lzzfl-jsw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r-fjgeqmm"/><path class="lzzfl-jsw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:dna"} {...others} />);
}

export default Component;
