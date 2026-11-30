import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f-c1j0pgo.css';
import '../../css/i/i_noixbhb.css';
import '../../css/u/ugt99iu2v.css';
import '../../css/v/v6c2qmy-t.css';
import '../../css/i/ibtwyhpfq.css';
import '../../css/o/ou7yjlb1b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="f-c1j0pgo"/><path class="i_noixbhb"/><path class="ugt99iu2v"/><path class="v6c2qmy-t"/><path class="ibtwyhpfq"/><path class="f-c1j0pgo"/><path class="ou7yjlb1b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:pencil-ruler-duotone"} {...others} />);
}

export default Component;
