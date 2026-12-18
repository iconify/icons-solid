import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xd7qjacxg.css';
import '../../css/v/vqmqlnbmt.css';
import '../../css/c/czdscmbfn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xd7qjacxg"/><circle class="vqmqlnbmt"/><path class="czdscmbfn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:horse"} {...others} />);
}

export default Component;
