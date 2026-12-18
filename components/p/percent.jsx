import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u29luy42p.css';
import '../../css/f/f3kezqm4l.css';
import '../../css/w/w2wsq6bui.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u29luy42p"/><path class="f3kezqm4l"/><path class="w2wsq6bui"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:percent"} {...others} />);
}

export default Component;
