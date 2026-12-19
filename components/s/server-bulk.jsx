import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/b/bx35nkbqm.css';
import '../../css/b/bo3ut8b2l.css';
import '../../css/l/l5ola1b4n.css';
import '../../css/y/ypqxi80ko.css';
import '../../css/w/w2d2u2bad.css';
import '../../css/b/bjcrw88kk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><g class="n52mgrb1s"><path class="bx35nkbqm"/><path class="bo3ut8b2l"/></g><path class="l5ola1b4n"/><path class="ypqxi80ko"/><path class="w2d2u2bad"/><path class="bjcrw88kk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:server-bulk"} {...others} />);
}

export default Component;
