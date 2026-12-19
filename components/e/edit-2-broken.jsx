import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/ednuef8pg.css';
import '../../css/h/hwzpk5b1g.css';
import '../../css/u/ukkt10b5k.css';
import '../../css/m/mq12fvblu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="ednuef8pg"/><path class="hwzpk5b1g"/><path class="ukkt10b5k"/><path class="mq12fvblu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:edit-2-broken"} {...others} />);
}

export default Component;
