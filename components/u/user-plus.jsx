import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/d/d7yoyk_pj.css';
import '../../css/i/iio59dbya.css';
import '../../css/j/jh1gmkbrc.css';
import '../../css/v/v289z5y_u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="d7yoyk_pj"/><path class="iio59dbya"/><path class="jh1gmkbrc"/><path class="v289z5y_u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:user-plus"} {...others} />);
}

export default Component;
