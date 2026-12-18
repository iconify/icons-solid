import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/issidgbdg.css';
import '../../css/e/ezmjzob8d.css';
import '../../css/i/iq7c02bsp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="issidgbdg"/><path class="ezmjzob8d"/><circle class="iq7c02bsp"/><line x1="9" x2="15" y1="16.5" y2="16.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:authenticator"} {...others} />);
}

export default Component;
