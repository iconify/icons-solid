import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/c/cubzhibml.css';
import '../../css/y/yq_ex5bwt.css';
import '../../css/b/b5b2fkpyl.css';
import '../../css/q/qlo_yxrwv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="cubzhibml wm-shadow"/><path class="yq_ex5bwt"/><path class="b5b2fkpyl"/><path class="qlo_yxrwv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:trumpet"} {...others} />);
}

export default Component;
