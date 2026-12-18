import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dlsndcz2m.css';
import '../../css/a/arplw2bob.css';
import '../../css/c/cx9icivpi.css';
import '../../css/l/liwjcsbgv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="dlsndcz2m"/><circle class="arplw2bob"/><circle class="cx9icivpi"/><path class="liwjcsbgv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chess-clock"} {...others} />);
}

export default Component;
