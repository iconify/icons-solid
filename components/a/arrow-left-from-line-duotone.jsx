import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zeou43bda.css';
import '../../css/l/lad5e7bhu.css';
import '../../css/d/ds--jac7t.css';
import '../../css/k/kj7yn7brs.css';
import '../../css/h/he7cpnbxn.css';
import '../../css/b/b_6ez9u7f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="zeou43bda"/><path class="lad5e7bhu"/><path class="ds--jac7t"/><path class="kj7yn7brs"/><path class="he7cpnbxn"/><path class="b_6ez9u7f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arrow-left-from-line-duotone"} {...others} />);
}

export default Component;
