import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zcwkwmbkq.css';
import '../../css/o/o15i6bbku.css';
import '../../css/x/xfleyxklg.css';
import '../../css/g/gmhlw_2lu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="zcwkwmbkq"/><path class="o15i6bbku"/><path class="o15i6bbku"/><path class="xfleyxklg"/><path class="gmhlw_2lu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:shield-house-duotone"} {...others} />);
}

export default Component;
