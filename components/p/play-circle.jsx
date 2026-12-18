import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h5hdeyban.css';
import '../../css/a/ay6_4-sgz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h5hdeyban"/><path class="ay6_4-sgz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:play-circle"} {...others} />);
}

export default Component;
