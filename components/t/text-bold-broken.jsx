import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bkr4gabod.css';
import '../../css/d/d6kr1hbap.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bkr4gabod"/><path class="d6kr1hbap"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:text-bold-broken"} {...others} />);
}

export default Component;
