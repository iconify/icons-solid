import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xmahh7b9t.css';
import '../../css/q/qy4e2ebar.css';
import '../../css/t/t63bvccrv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xmahh7b9t"/><circle class="qy4e2ebar"/><path class="t63bvccrv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wax-seal"} {...others} />);
}

export default Component;
