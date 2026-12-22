import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/opj1n_lpv.css';
import '../../css/e/ezwyuocse.css';
import '../../css/j/jlnf-abbz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="opj1n_lpv"/><path class="ezwyuocse"/><path class="jlnf-abbz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:square-x"} {...others} />);
}

export default Component;
