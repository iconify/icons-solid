import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fawk0-o8h.css';
import '../../css/d/dypk_21qo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fawk0-o8h"/><path class="dypk_21qo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:key"} {...others} />);
}

export default Component;
