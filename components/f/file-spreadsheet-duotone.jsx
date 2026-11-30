import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oge_lhbou.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/g/g9rocc3si.css';
import '../../css/j/j_r0_dcaw.css';
import '../../css/v/vowrrcxvu.css';
import '../../css/o/o4wt8cgvb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="oge_lhbou"/><path class="oge_lhbou"/><path class="boz1ay-3b"/><path class="g9rocc3si"/><path class="j_r0_dcaw"/><path class="vowrrcxvu"/><path class="o4wt8cgvb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-spreadsheet-duotone"} {...others} />);
}

export default Component;
