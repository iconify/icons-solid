import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/z/zm128cb7e.css';
import '../../css/v/v8lf3zj9o.css';
import '../../css/g/gezw-qv1v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="zm128cb7e"/><path class="v8lf3zj9o"/><path class="gezw-qv1v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:document-favorite-2"} {...others} />);
}

export default Component;
