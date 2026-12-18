import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uru0ifjob.css';
import '../../css/a/avpn930ft.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uru0ifjob"/><path class="avpn930ft"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:parking-search"} {...others} />);
}

export default Component;
