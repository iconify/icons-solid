import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e64s1obxe.css';
import '../../css/t/t3ux9-bfm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="e64s1obxe"/><path class="t3ux9-bfm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:stress"} {...others} />);
}

export default Component;
