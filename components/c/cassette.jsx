import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zn4j_711r.css';
import '../../css/z/zmuoee1bv.css';
import '../../css/w/wc5r02-tn.css';
import '../../css/q/qwcznvbho.css';
import '../../css/l/lz2ednb3f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zn4j_711r"/><path class="zmuoee1bv"/><path class="wc5r02-tn"/><path class="qwcznvbho"/><path class="lz2ednb3f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cassette"} {...others} />);
}

export default Component;
