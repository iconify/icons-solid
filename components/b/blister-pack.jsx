import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sfuyqj3rc.css';
import '../../css/v/v4j8a0p_c.css';
import '../../css/z/zgz8bkbfy.css';
import '../../css/p/p_wjp0q1p.css';
import '../../css/f/f8x-dxbuk.css';
import '../../css/z/z1ufwvbke.css';
import '../../css/i/ieivh34lm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="sfuyqj3rc"/><circle class="v4j8a0p_c"/><circle class="zgz8bkbfy"/><circle class="p_wjp0q1p"/><circle class="f8x-dxbuk"/><circle class="z1ufwvbke"/><circle class="ieivh34lm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:blister-pack"} {...others} />);
}

export default Component;
