import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/p/p1plwcsgm.css';
import '../../css/q/qs259nb6u.css';
import '../../css/c/c-6pe8beo.css';
import '../../css/h/hb-egpd8l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="p1plwcsgm"/><path class="qs259nb6u"/><path class="c-6pe8beo"/></g><path class="hb-egpd8l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:headphone-duotone"} {...others} />);
}

export default Component;
