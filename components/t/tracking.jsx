import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pwi7j5b3g.css';
import '../../css/l/lqsvokllx.css';
import '../../css/f/fj4yxf_0w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="pwi7j5b3g"/><circle class="lqsvokllx"/><path class="fj4yxf_0w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:tracking"} {...others} />);
}

export default Component;
