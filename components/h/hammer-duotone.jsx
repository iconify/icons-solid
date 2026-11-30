import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fhhot_bbq.css';
import '../../css/l/lo4ocebfl.css';
import '../../css/u/u66t0dnuu.css';
import '../../css/k/ke2es4e8t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="fhhot_bbq"/><path class="lo4ocebfl"/><path class="u66t0dnuu"/><path class="ke2es4e8t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hammer-duotone"} {...others} />);
}

export default Component;
