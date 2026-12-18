import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ym_yte0ou.css';
import '../../css/l/lxqdbpbzn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ym_yte0ou"/><path class="lxqdbpbzn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:arrow-down-long"} {...others} />);
}

export default Component;
