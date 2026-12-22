import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/gs_89hbvf.css';
import '../../css/w/w4jng1hze.css';
import '../../css/l/lf2d9ybrh.css';
import '../../css/b/beq2e-ask.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="gs_89hbvf"/><path class="w4jng1hze"/><path class="lf2d9ybrh"/><path class="beq2e-ask"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:archive-restore"} {...others} />);
}

export default Component;
