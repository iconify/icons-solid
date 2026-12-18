import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wjdxlc6cl.css';
import '../../css/x/xn6e38btf.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/p/pzho6vrsz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="wjdxlc6cl"/><circle class="xn6e38btf"/><circle class="k5cuun4bu"/><circle class="pzho6vrsz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:password"} {...others} />);
}

export default Component;
