import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bq0ypf47a.css';
import '../../css/j/jlu6bb5vt.css';
import '../../css/l/l6tglk2jt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bq0ypf47a"/><path class="jlu6bb5vt"/><path class="l6tglk2jt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:slider-vertical-2"} {...others} />);
}

export default Component;
