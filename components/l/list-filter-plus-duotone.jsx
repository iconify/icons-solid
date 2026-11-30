import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qedqzdbkl.css';
import '../../css/e/eei7yacpc.css';
import '../../css/h/hz4shobgk.css';
import '../../css/v/v7zhtch9j.css';
import '../../css/b/b1cpcufny.css';
import '../../css/p/paevp_n7j.css';
import '../../css/v/vslz5yb3q.css';
import '../../css/e/eob2zbc5p.css';
import '../../css/l/lb-aoir-c.css';
import '../../css/s/szf03gn7x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qedqzdbkl"/><path class="eei7yacpc"/><path class="hz4shobgk"/><path class="v7zhtch9j"/><path class="b1cpcufny"/><path class="paevp_n7j"/><path class="vslz5yb3q"/><path class="eob2zbc5p"/><path class="lb-aoir-c"/><path class="szf03gn7x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:list-filter-plus-duotone"} {...others} />);
}

export default Component;
