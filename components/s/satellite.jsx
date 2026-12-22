import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/s_71xrbri.css';
import '../../css/a/ag5gr0bqs.css';
import '../../css/o/o3h2y89fq.css';
import '../../css/d/da4_w-zci.css';
import '../../css/j/js5748bbn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="s_71xrbri"/><path class="ag5gr0bqs"/><path class="o3h2y89fq"/><path class="da4_w-zci"/><path class="js5748bbn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:satellite"} {...others} />);
}

export default Component;
