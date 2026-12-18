import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s6pc3jbjo.css';
import '../../css/m/mwq0_bc8m.css';
import '../../css/p/p25ix82qq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="s6pc3jbjo"/><path class="mwq0_bc8m"/><rect class="p25ix82qq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:referee"} {...others} />);
}

export default Component;
