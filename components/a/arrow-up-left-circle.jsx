import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yp9hz_b9o.css';
import '../../css/d/dgikhm50s.css';
import '../../css/y/yunaau1lf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yp9hz_b9o"/><path class="dgikhm50s"/><path class="yunaau1lf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:arrow-up-left-circle"} {...others} />);
}

export default Component;
