import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z-a86b9uj.css';
import '../../css/n/nv9so-r7v.css';
import '../../css/n/n8lqkzesy.css';
import '../../css/s/s352ibbjl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="z-a86b9uj"><path class="nv9so-r7v"/><path class="n8lqkzesy"/></g><path class="s352ibbjl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:layout-grid-stack-down-duo-stroke"} {...others} />);
}

export default Component;
