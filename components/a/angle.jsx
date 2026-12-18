import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/ckdjdlkqq.css';
import '../../css/s/s5lxc8bfr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ckdjdlkqq"/><path class="s5lxc8bfr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:angle"} {...others} />);
}

export default Component;
