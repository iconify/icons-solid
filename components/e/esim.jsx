import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ylk9wz-vp.css';
import '../../css/s/s0g6oobmp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ylk9wz-vp"/><rect class="s0g6oobmp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:esim"} {...others} />);
}

export default Component;
