import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zvxj0bc6h.css';
import '../../css/r/rpr9gabxa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zvxj0bc6h"/><path class="rpr9gabxa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cloud-moon"} {...others} />);
}

export default Component;
