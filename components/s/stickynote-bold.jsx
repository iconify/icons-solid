import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/aj72ruwua.css';
import '../../css/v/v8_eyvo5v.css';
import '../../css/n/nmh7n9b1f.css';
import '../../css/b/b36bm7zgp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="aj72ruwua"/><path class="v8_eyvo5v"/><path class="nmh7n9b1f"/><path class="nmh7n9b1f"/><path class="b36bm7zgp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:stickynote-bold"} {...others} />);
}

export default Component;
