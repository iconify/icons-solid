import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/u9hbox-0q.css';
import '../../css/j/ji3j3fb1x.css';

const viewBox = {"width":83,"height":83};
const content = `<g class="ft5dv1b6b"><path class="u9hbox-0q"/><path class="ji3j3fb1x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:optimizely"} {...others} />);
}

export default Component;
