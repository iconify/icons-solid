import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mdd9rz7mo.css';
import '../../css/x/x6dci7t0n.css';
import '../../css/y/yvsf9nbdj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="mdd9rz7mo"/><path class="x6dci7t0n"/><path class="yvsf9nbdj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arm-sling"} {...others} />);
}

export default Component;
