import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rf5mkcmly.css';
import '../../css/m/mc0xsbc8v.css';
import '../../css/a/arc4vc-zt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rf5mkcmly"/><rect class="mc0xsbc8v"/><path class="arc4vc-zt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:martial-arts"} {...others} />);
}

export default Component;
