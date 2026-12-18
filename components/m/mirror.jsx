import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xc79hyepk.css';
import '../../css/e/ez__-jb1z.css';
import '../../css/b/bogdjh21k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xc79hyepk"/><path class="ez__-jb1z"/><path class="bogdjh21k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:mirror"} {...others} />);
}

export default Component;
