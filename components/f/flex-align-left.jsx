import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zpvzpbc7k.css';
import '../../css/l/lkk_5tb-m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zpvzpbc7k"/><path class="lkk_5tb-m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:flex-align-left"} {...others} />);
}

export default Component;
