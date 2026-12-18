import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ah30wfbuw.css';
import '../../css/q/qwu_fxl2y.css';
import '../../css/z/zl_806o8f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ah30wfbuw"/><circle class="qwu_fxl2y"/><circle class="zl_806o8f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cucumber"} {...others} />);
}

export default Component;
