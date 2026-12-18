import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/reh-6zbon.css';
import '../../css/k/kncpr53gf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="reh-6zbon"/><path class="kncpr53gf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:saddle"} {...others} />);
}

export default Component;
