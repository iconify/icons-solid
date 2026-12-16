import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fo6whdcel.css';
import '../../css/c/cnxbqwbuy.css';
import '../../css/p/pk5jhmbny.css';
import '../../css/n/naydij8ih.css';
import '../../css/b/bomrp3w1q.css';
import '../../css/t/tbq5r7-os.css';
import '../../css/n/n6ev14tmw.css';
import '../../css/f/fefrnftar.css';
import '../../css/y/y5s6ffivy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="fo6whdcel wm-k"/><path class="cnxbqwbuy wm-k"/><path class="pk5jhmbny wm-k"/><path class="naydij8ih wm-k"/><path class="bomrp3w1q wm-shine"/><path class="tbq5r7-os wm-a"/><path class="n6ev14tmw wm-s"/><path class="fefrnftar wm-s"/><path class="wm-s y5s6ffivy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:whale"} {...others} />);
}

export default Component;
