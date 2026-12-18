import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/enkhqobha.css';
import '../../css/m/mzxol-ozf.css';
import '../../css/l/lkk_5tb-m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="enkhqobha"/><path class="mzxol-ozf"/><path class="lkk_5tb-m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:table"} {...others} />);
}

export default Component;
