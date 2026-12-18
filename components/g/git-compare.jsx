import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iaji0abaq.css';
import '../../css/p/pmgxe6ilg.css';
import '../../css/c/c3vd_zb_n.css';
import '../../css/a/axq0ohbds.css';
import '../../css/e/esbmkmiyz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="iaji0abaq"/><circle class="pmgxe6ilg"/><path class="c3vd_zb_n"/><path class="axq0ohbds"/><path class="esbmkmiyz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:git-compare"} {...others} />);
}

export default Component;
