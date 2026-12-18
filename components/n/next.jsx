import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xl-y25bok.css';
import '../../css/z/zphnvityp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xl-y25bok"/><path class="zphnvityp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:next"} {...others} />);
}

export default Component;
