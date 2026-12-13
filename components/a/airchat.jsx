import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bi12bsetm.css';
import '../../css/b/bluvd3bvu.css';
import '../../css/y/yw8uu6bvy.css';
import '../../css/y/yqy5fvb3e.css';
import '../../css/l/ljymfbb9n.css';
import '../../css/o/o4l647jnf.css';

const viewBox = {"width":228,"height":50};
const content = `<g class="bi12bsetm"><path class="bluvd3bvu"/><path class="yw8uu6bvy"/><path class="yqy5fvb3e"/><path class="ljymfbb9n"/><path class="o4l647jnf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:airchat"} {...others} />);
}

export default Component;
