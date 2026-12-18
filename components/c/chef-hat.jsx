import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/adtnlezas.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="adtnlezas"/><line x1="6.5" x2="17.5" y1="17" y2="17"/><line x1="10" x2="10" y1="17" y2="14"/><line x1="14" x2="14" y1="17" y2="14"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chef-hat"} {...others} />);
}

export default Component;
