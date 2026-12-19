import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/klpatrehb.css';
import '../../css/r/r6b43ob4t.css';
import '../../css/j/jk_fp4bwe.css';
import '../../css/x/xnjubt8rw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="klpatrehb"/><path class="r6b43ob4t"/><path class="jk_fp4bwe"/><path class="xnjubt8rw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-disscount"} {...others} />);
}

export default Component;
