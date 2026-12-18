import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a92o76wzm.css';
import '../../css/s/sgkuiw5-n.css';
import '../../css/z/zcgr4rbxt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a92o76wzm"/><path class="sgkuiw5-n"/><path class="zcgr4rbxt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:align-bottom"} {...others} />);
}

export default Component;
