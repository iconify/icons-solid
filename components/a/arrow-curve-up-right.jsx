import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sg1qhbbur.css';
import '../../css/g/gp3gil0ft.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sg1qhbbur"/><path class="gp3gil0ft"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-curve-up-right"} {...others} />);
}

export default Component;
