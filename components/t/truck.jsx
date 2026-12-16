import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/c/cgh4-zbfo.css';
import '../../css/b/bqntf2bgl.css';
import '../../css/i/i9qt9v-vo.css';
import '../../css/t/tpw3ihbjl.css';
import '../../css/x/x8iswkbju.css';
import '../../css/l/lvsv4_b-t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="cgh4-zbfo wm-shadow"/><path class="bqntf2bgl wm-shadow"/><path class="i9qt9v-vo"/><path class="tpw3ihbjl"/><path class="x8iswkbju"/><path class="lvsv4_b-t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:truck"} {...others} />);
}

export default Component;
