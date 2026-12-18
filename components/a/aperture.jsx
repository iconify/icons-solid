import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/ciskmib3d.css';
import '../../css/q/q7beyxbdr.css';
import '../../css/i/i_4s2gwpd.css';
import '../../css/y/ytx131q6a.css';
import '../../css/q/q9o03tbsb.css';
import '../../css/l/l7s4a3ytw.css';
import '../../css/z/zjcoh8b5l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ciskmib3d"/><path class="q7beyxbdr"/><path class="i_4s2gwpd"/><path class="ytx131q6a"/><path class="q9o03tbsb"/><path class="l7s4a3ytw"/><path class="zjcoh8b5l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:aperture"} {...others} />);
}

export default Component;
