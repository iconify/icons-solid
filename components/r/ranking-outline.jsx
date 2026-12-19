import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hgiz5xbev.css';
import '../../css/v/visxs46lk.css';
import '../../css/v/vj60bhlls.css';
import '../../css/w/wp1wb4bqa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="hgiz5xbev"/><path class="visxs46lk"/><path class="vj60bhlls"/><path class="wp1wb4bqa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ranking-outline"} {...others} />);
}

export default Component;
