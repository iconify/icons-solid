import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fdhiz3tsy.css';
import '../../css/h/hk5r7k56i.css';
import '../../css/z/zpul-2bdu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="fdhiz3tsy"/><path class="hk5r7k56i"/><path class="zpul-2bdu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:charger"} {...others} />);
}

export default Component;
