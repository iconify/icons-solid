import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fq-3o4bwt.css';
import '../../css/z/zdducy-um.css';
import '../../css/c/cd5mfpgqy.css';
import '../../css/h/hf617yxtt.css';
import '../../css/a/a0gtrrbuj.css';
import '../../css/j/j_df9acfb.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fq-3o4bwt"/><path class="zdducy-um"/><path class="cd5mfpgqy"/><path class="hf617yxtt"/><path class="a0gtrrbuj"/><path class="j_df9acfb"/><path class="rsrhfac5n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:gps-off"} {...others} />);
}

export default Component;
