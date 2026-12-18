import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v7cgb6bbp.css';
import '../../css/z/z2cmb0bur.css';
import '../../css/y/yz66fib2z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v7cgb6bbp"/><path class="z2cmb0bur"/><path class="yz66fib2z"/><line x1="12" x2="12" y1="7" y2="8.5"/><line x1="12" x2="12" y1="15.5" y2="17"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:subscription"} {...others} />);
}

export default Component;
