import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zx4657bgy.css';
import '../../css/q/qho05jbab.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="zx4657bgy"/><path class="qho05jbab"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:berries"} {...others} />);
}

export default Component;
