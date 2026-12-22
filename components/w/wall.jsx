import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/i/izoh09b7w.css';
import '../../css/u/u4m56fbji.css';
import '../../css/s/szz1hlbbv.css';
import '../../css/e/ezuct_bbn.css';
import '../../css/t/ttqne1b5f.css';
import '../../css/h/he466bavs.css';
import '../../css/y/y2joh98_c.css';
import '../../css/q/q7p0sibsh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="izoh09b7w"/><path class="u4m56fbji"/><path class="szz1hlbbv"/><path class="ezuct_bbn"/><path class="ttqne1b5f"/><path class="he466bavs"/><path class="y2joh98_c"/><path class="q7p0sibsh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:wall"} {...others} />);
}

export default Component;
