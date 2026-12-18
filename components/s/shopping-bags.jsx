import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u_4fnibad.css';
import '../../css/a/ale3b2bft.css';
import '../../css/x/xim8qgbua.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u_4fnibad"/><path class="ale3b2bft"/><path class="xim8qgbua"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:shopping-bags"} {...others} />);
}

export default Component;
