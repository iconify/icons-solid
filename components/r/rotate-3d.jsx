import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nowjydbmh.css';
import '../../css/w/wzb-jhb3z.css';
import '../../css/u/u163qbcte.css';
import '../../css/m/mzhonbc1w.css';
import '../../css/j/jl3h66bgi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nowjydbmh"/><path class="wzb-jhb3z"/><path class="u163qbcte"/><path class="mzhonbc1w"/><path class="jl3h66bgi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:rotate-3d"} {...others} />);
}

export default Component;
