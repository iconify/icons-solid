import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/zj2v0fbrp.css';
import '../../css/p/p5b_t4lru.css';
import '../../css/o/ogkk52a5r.css';
import '../../css/n/nhgs4cc9u.css';
import '../../css/a/aw71fym1k.css';
import '../../css/j/ja_9sibvx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="zj2v0fbrp"/><path class="p5b_t4lru"/><path class="ogkk52a5r"/></g><path class="nhgs4cc9u"/><path class="aw71fym1k"/><path class="ja_9sibvx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:24-support-duotone"} {...others} />);
}

export default Component;
