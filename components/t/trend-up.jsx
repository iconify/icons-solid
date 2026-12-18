import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o39jl_oae.css';
import '../../css/c/cz0-92qmh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o39jl_oae"/><path class="cz0-92qmh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:trend-up"} {...others} />);
}

export default Component;
