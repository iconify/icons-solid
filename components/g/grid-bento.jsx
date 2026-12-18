import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dxon-mtqm.css';
import '../../css/e/eub1vsbqx.css';
import '../../css/v/v6oq9ghhh.css';
import '../../css/f/fowo-6w1j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dxon-mtqm"/><path class="eub1vsbqx"/><path class="v6oq9ghhh"/><path class="fowo-6w1j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:grid-bento"} {...others} />);
}

export default Component;
