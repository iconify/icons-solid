import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qtkhtlb_y.css';
import '../../css/o/on--g3b8m.css';
import '../../css/x/xeu1mhbzu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qtkhtlb_y"/><circle class="on--g3b8m"/><circle class="xeu1mhbzu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:onesie"} {...others} />);
}

export default Component;
