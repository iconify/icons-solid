import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dxon-mtqm.css';
import '../../css/o/o1yew01rj.css';
import '../../css/y/y370w_cuw.css';
import '../../css/c/c9wiuybfl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dxon-mtqm"/><path class="o1yew01rj"/><path class="y370w_cuw"/><path class="c9wiuybfl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-3-broken"} {...others} />);
}

export default Component;
