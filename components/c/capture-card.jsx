import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yz_vz4boo.css';
import '../../css/o/oecch64td.css';
import '../../css/u/u640kac1e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="yz_vz4boo"/><path class="oecch64td"/><circle class="u640kac1e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:capture-card"} {...others} />);
}

export default Component;
