import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x95u3i76p.css';
import '../../css/a/aecku2btw.css';
import '../../css/x/xet0iybws.css';
import '../../css/e/e_f4gkj_y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x95u3i76p"/><path class="aecku2btw"/><path class="xet0iybws"/><path class="e_f4gkj_y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:podcast"} {...others} />);
}

export default Component;
