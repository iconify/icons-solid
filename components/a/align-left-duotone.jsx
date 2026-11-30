import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/ctlqqabod.css';
import '../../css/h/hr2odxbdd.css';
import '../../css/r/rnoczvcre.css';
import '../../css/t/t_l-p1bke.css';
import '../../css/u/ug3z9lush.css';
import '../../css/e/etjt6ibho.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ctlqqabod"/><path class="hr2odxbdd"/><path class="rnoczvcre"/><path class="t_l-p1bke"/><path class="ug3z9lush"/><path class="etjt6ibho"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:align-left-duotone"} {...others} />);
}

export default Component;
