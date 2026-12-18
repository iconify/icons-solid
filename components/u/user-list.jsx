import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/eb-jj88gg.css';
import '../../css/y/yflyypbwn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="eb-jj88gg"/><path class="yflyypbwn"/><line x1="16.5" x2="21" y1="7" y2="7"/><line x1="16.5" x2="21" y1="12" y2="12"/><line x1="16.5" x2="21" y1="17" y2="17"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:user-list"} {...others} />);
}

export default Component;
