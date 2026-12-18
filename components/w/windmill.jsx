import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y15lf_2vw.css';
import '../../css/y/yp9ci1cal.css';
import '../../css/y/yrrh9z9_u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y15lf_2vw"/><circle class="yp9ci1cal"/><path class="yrrh9z9_u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:windmill"} {...others} />);
}

export default Component;
