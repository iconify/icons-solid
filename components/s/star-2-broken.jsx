import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vtgxm9b3d.css';
import '../../css/j/j8ie-qoaa.css';
import '../../css/h/h25x8lbnv.css';
import '../../css/i/i0b6uibpu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vtgxm9b3d"/><path class="j8ie-qoaa"/><path class="h25x8lbnv"/><path class="i0b6uibpu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:star-2-broken"} {...others} />);
}

export default Component;
