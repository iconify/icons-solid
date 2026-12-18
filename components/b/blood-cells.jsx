import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vucp4sbbs.css';
import '../../css/x/xdsp00vit.css';
import '../../css/r/rafbijvwj.css';
import '../../css/s/so_-2op3m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="vucp4sbbs"/><circle class="xdsp00vit"/><path class="rafbijvwj"/><path class="so_-2op3m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:blood-cells"} {...others} />);
}

export default Component;
