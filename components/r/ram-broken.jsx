import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d13ihksbp.css';
import '../../css/g/g8ga7hjqg.css';
import '../../css/v/v6fsaibkd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="d13ihksbp"/><path class="g8ga7hjqg"/><path class="v6fsaibkd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ram-broken"} {...others} />);
}

export default Component;
