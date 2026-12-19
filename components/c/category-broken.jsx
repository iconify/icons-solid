import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/m/m9gg_0b9i.css';
import '../../css/u/u0jsczbdg.css';
import '../../css/x/xtrau3bem.css';
import '../../css/y/y6z9hfeyo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="m9gg_0b9i"/><path class="u0jsczbdg"/><path class="xtrau3bem"/><path class="y6z9hfeyo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:category-broken"} {...others} />);
}

export default Component;
