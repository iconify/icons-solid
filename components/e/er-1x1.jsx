import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jy6v7eb4r.css';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/bdv59sx-t.css';
import '../../css/v/vjdsjvgfn.css';
import '../../css/a/actdht87n.css';
import '../../css/d/dsucbtb4l.css';

const viewBox = {"width":512,"height":512};
const content = `<defs><clipPath id="SVGIm7SndZc"><path class="jy6v7eb4r"/></clipPath></defs><g clip-path="url(#SVGIm7SndZc)" class="d2kvgvbvc"><path class="bdv59sx-t"/><path class="vjdsjvgfn"/><path class="actdht87n"/><path class="dsucbtb4l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:er-1x1"} {...others} />);
}

export default Component;
