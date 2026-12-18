import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/i/i8cdivf8c.css';
import '../../css/d/de9gu_b1y.css';
import '../../css/h/ham0q6h3y.css';
import '../../css/s/sr4if8bfm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jgjjp7t-j"/><circle class="i8cdivf8c"/><circle class="de9gu_b1y"/><circle class="ham0q6h3y"/><circle class="sr4if8bfm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:stove"} {...others} />);
}

export default Component;
