import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y3qjm7fsv.css';
import '../../css/f/fhj3-bh8f.css';
import '../../css/x/xdxjbh2bi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y3qjm7fsv"/><circle class="fhj3-bh8f"/><circle class="xdxjbh2bi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:coin-purse"} {...others} />);
}

export default Component;
