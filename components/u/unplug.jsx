import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/z/z5a270brh.css';
import '../../css/d/d6s253bth.css';
import '../../css/f/fjiyp9b6b.css';
import '../../css/x/x69gtrb4g.css';
import '../../css/u/ui751dy0p.css';
import '../../css/o/o1n08jbct.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="z5a270brh"/><path class="d6s253bth"/><path class="fjiyp9b6b"/><path class="x69gtrb4g"/><path class="ui751dy0p"/><path class="o1n08jbct"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:unplug"} {...others} />);
}

export default Component;
