import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a2h6d7bdn.css';
import '../../css/w/w4s1mvbpd.css';
import '../../css/r/rnx9a-xuu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a2h6d7bdn"/><path class="w4s1mvbpd"/><circle class="rnx9a-xuu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hand-truck"} {...others} />);
}

export default Component;
