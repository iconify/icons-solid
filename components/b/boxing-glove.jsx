import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/j/jd3o7eoju.css';
import '../../css/r/rw-fwd-4t.css';
import '../../css/h/hy9xv4b9w.css';
import '../../css/r/r033z2_cs.css';
import '../../css/z/z7tzt6ziq.css';
import '../../css/g/glujh9u9e.css';
import '../../css/b/bhedzvb9j.css';
import '../../css/h/hi_sm0dxh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="jd3o7eoju"/><path class="rw-fwd-4t"/><path class="hy9xv4b9w wm-shine"/><path class="r033z2_cs wm-k"/><path class="wm-a z7tzt6ziq"/><path class="glujh9u9e"/><path class="bhedzvb9j"/><path class="hi_sm0dxh wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:boxing-glove"} {...others} />);
}

export default Component;
